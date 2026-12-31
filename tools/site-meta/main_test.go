package main

import "testing"

func TestLocaleOf(t *testing.T) {
	if got := localeOf("/AKMaaa/en/news/", "/AKMaaa"); got != "en" {
		t.Fatalf("locale = %s", got)
	}
	if got := localeOf("/AKMaaa/news/", "/AKMaaa"); got != "ja" {
		t.Fatalf("locale = %s", got)
	}
	if got := localeOf("/AKMaaa/ar/news/", "/AKMaaa"); got != "ar" {
		t.Fatalf("locale = %s", got)
	}
}

func TestNormalizeBase(t *testing.T) {
	if got := normalizeBase("/AKMaaa/"); got != "/AKMaaa" {
		t.Fatalf("base = %s", got)
	}
}
