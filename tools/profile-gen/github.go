package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"strconv"
	"sync"
	"time"
)

const (
	maxAttempts  = 4
	maxRetryWait = 60 * time.Second
)

// statusError は GitHub API が 2xx 以外を返したことを表す。
// 公開リポの Actions ログに出るため、リポ名を含む URL は持たせない。
type statusError struct{ code int }

func (e *statusError) Error() string {
	return fmt.Sprintf("GitHub API returned %d %s", e.code, http.StatusText(e.code))
}

func isStatusError(err error) bool {
	var se *statusError
	return errors.As(err, &se)
}

// client は同時リクエスト数を制限した GitHub API クライアント。
type client struct {
	http    *http.Client
	baseURL string
	token   string
	slots   chan struct{}
	backoff time.Duration
}

func newClient(baseURL, token string, concurrency int) *client {
	return &client{
		http:    &http.Client{Timeout: 60 * time.Second},
		baseURL: baseURL,
		token:   token,
		slots:   make(chan struct{}, concurrency),
		backoff: time.Second,
	}
}

// get は path を取得して out にデコードする。一時的な失敗とレート制限は待って再試行する。
func (c *client) get(ctx context.Context, path string, out any) error {
	for attempt := 1; ; attempt++ {
		wait, err := c.try(ctx, path, out)
		if err == nil || wait < 0 || attempt == maxAttempts {
			return err
		}
		if wait == 0 {
			wait = c.backoff << (attempt - 1)
		}
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-time.After(wait):
		}
	}
}

// try は1回だけリクエストする。wait は再試行までの待ち時間で、0 は既定値、負は再試行しない。
func (c *client) try(ctx context.Context, path string, out any) (wait time.Duration, err error) {
	select {
	case c.slots <- struct{}{}:
		defer func() { <-c.slots }()
	case <-ctx.Done():
		return -1, ctx.Err()
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.baseURL+path, nil)
	if err != nil {
		return -1, errors.New("invalid GitHub API request")
	}
	req.Header.Set("Authorization", "Bearer "+c.token)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("X-GitHub-Api-Version", "2022-11-28")
	req.Header.Set("User-Agent", "AKMaaa-profile-gen")

	res, err := c.http.Do(req)
	if err != nil {
		// url.Error は URL（＝リポ名）を含むので、中身のエラーだけを返す。
		var ue *url.Error
		if errors.As(err, &ue) {
			err = ue.Err
		}
		return 0, fmt.Errorf("GitHub API request failed: %w", err)
	}
	defer res.Body.Close()

	if res.StatusCode/100 != 2 {
		return retryWait(res), &statusError{res.StatusCode}
	}
	if err := json.NewDecoder(res.Body).Decode(out); err != nil {
		return 0, fmt.Errorf("decode GitHub API response: %w", err)
	}
	return 0, nil
}

func retryWait(res *http.Response) time.Duration {
	limited := res.StatusCode == http.StatusTooManyRequests || res.StatusCode == http.StatusForbidden
	if limited {
		if s, err := strconv.Atoi(res.Header.Get("Retry-After")); err == nil {
			return capWait(time.Duration(s) * time.Second)
		}
		if res.Header.Get("X-RateLimit-Remaining") == "0" {
			if reset, err := strconv.ParseInt(res.Header.Get("X-RateLimit-Reset"), 10, 64); err == nil {
				return capWait(max(time.Until(time.Unix(reset, 0)), time.Second))
			}
		}
	}
	if res.StatusCode == http.StatusTooManyRequests || res.StatusCode >= 500 {
		return 0
	}
	return -1
}

// capWait は長すぎる待ち時間を「再試行しない」に変える。
func capWait(d time.Duration) time.Duration {
	if d > maxRetryWait {
		return -1
	}
	return d
}

// mapAll は items を並行に処理し、結果を入力と同じ順で返す。
// 1件でもエラーになれば残りを中断し、最初のエラーを返す。
// 同時リクエスト数は client 側で制限する。
func mapAll[T, R any](ctx context.Context, items []T, fn func(context.Context, T) (R, error)) ([]R, error) {
	ctx, cancel := context.WithCancelCause(ctx)
	defer cancel(nil)

	out := make([]R, len(items))
	var wg sync.WaitGroup
	for i, item := range items {
		wg.Go(func() {
			r, err := fn(ctx, item)
			if err != nil {
				cancel(err)
				return
			}
			out[i] = r
		})
	}
	wg.Wait()
	if err := context.Cause(ctx); err != nil {
		return nil, err
	}
	return out, nil
}
