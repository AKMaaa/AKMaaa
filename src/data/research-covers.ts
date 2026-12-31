import type { Locale } from '../library/i18n';

type Cover = {
	src: string;
	alt: string;
};

const covers: Record<string, { en: Cover; ja: Cover }> = {
	wh59twk9leqo: {
		en: {
			src: '/images/research/career-ai.webp',
			alt: 'Four-session study design and pre-post survey outcomes for 59 eighth graders',
		},
		ja: {
			src: '/images/research/career-ai-ja.webp',
			alt: '中学2年生59名を対象とした4回構成の授業デザインと事前・事後調査の結果',
		},
	},
	xctafg6fwmp7: {
		en: {
			src: '/images/research/genai-patterns.webp',
			alt: 'Bar chart of coded AI request categories and Spearman correlations with programming experience',
		},
		ja: {
			src: '/images/research/genai-patterns-ja.webp',
			alt: 'AIへの依頼カテゴリの件数と、プログラミング経験とのSpearman相関',
		},
	},
	i5er93fwd2: {
		en: {
			src: '/images/research/jhs-problem.webp',
			alt: 'Grouped bar chart of ChatGPT Literacy Scale means before and after instruction, with standard deviations',
		},
		ja: {
			src: '/images/research/jhs-problem-ja.webp',
			alt: '指導前後のChatGPT Literacy Scaleの平均と標準偏差',
		},
	},
};

export const researchCover = (id: string, locale: Locale): Cover | undefined => {
	const cover = covers[id];
	if (!cover) return undefined;
	return locale === 'ja' ? cover.ja : cover.en;
};
