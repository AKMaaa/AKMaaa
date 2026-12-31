import type { Locale } from '../library/i18n';
import type { Research } from '../library/microcms';

type ResearchCopy = {
	title: string;
	venue: string;
	summary: string;
};

const ja: Record<string, ResearchCopy> = {
	wh59twk9leqo: {
		title:
			'人間とAIの共生に向けた職務タスク着目のキャリア教育が、生徒のAIキャリア関心とキャリア適応力に及ぼす効果',
		venue:
			'Lecture Notes in Computer Science（Artificial Intelligence in Education. AIED 2026）309–317 / 査読あり',
		summary:
			'生成AIが職務のタスクや役割を変えつつあるなか、多くの若者はAIに仕事を奪われるのではないかと不安を感じています。本研究では、AIが仕事をどのように変えうるかを職務タスクの単位で検討し、人間とAIが共生するための力を言葉にできるよう、4回構成のキャリア教育プログラムを設計・評価しました。生徒は関心のある職業を選び、その主要なタスクを特定し、AIによる自動化が進みやすいタスクと、人間に価値が残るタスクを考えたうえで、AIとともに働くための力へと結びつけました。学んだことや調べたことを整理し、人間とAIそれぞれの強み、および共生のための力を自分の言葉で述べるよう促すため、Gemini 2.5 Flash を用いた大規模言語モデルによるフィードバックシステムを実装しました。プログラムの4回すべてを終えた日本の中学2年生59名の事前・事後調査を分析しました。AIへの不安に有意な変化は見られませんでしたが、AI関連のキャリアへの関心は有意に高まりました。選んだ職業における人間とAIの役割判断や、職場でのAI利用の利点と課題の認識を含む、AI学習の関連性、AIキャリアへの意識、AIキャリア適応力の項目でも、有意な向上が報告されました。最終の統合的な記述はおおむね基準を満たしていましたが、職務タスクと共生に必要な力を明示的に結びつける一貫した説明の構成には、多くの生徒が難しさを示しました。以上より、人間とAIの共生に向けた職務タスク着目のキャリア教育は、中等教育前期における生徒のAIキャリア関心、AIキャリア意識、AIキャリア適応力の向上に寄与することが示唆されます。',
	},
	xctafg6fwmp7: {
		title: '高校のプログラミング学習における生成AIの利用パターンと学習者特性との関連',
		venue: 'AI-CTE-STEM 2026 会議録 / 査読あり',
		summary:
			'生成AIはプログラミング学習の支援に広く使われつつありますが、その教育的な価値は、学習者がAIとどう関わるか、また学習者の特性によって変わりうると考えられます。本研究では、（RQ1）日本の高校生が micro:bit のプログラミング中に生成AIコーチをどのように使ったか、（RQ2）事前調査の指標（プログラミングの自己効力感、AI利用頻度、プログラミング経験）が観察された利用パターンとどのように関連したかを検討しました。対象は必修の情報科を受講する1年生122名で、6回構成の単元を通じて、ブラウザ上のAIシステムを任意に利用できました。すべてのやり取りを記録し、既存の枠組み（Groothuijsen et al., 2024; Yang et al., 2024）に従って機能的な目的と利用の質をコーディングしました。利用は解決策としてのコード生成が大半を占め、概念理解が二番目に多く、デバッグとコード説明は少なく、最適化は観察されませんでした。理想的でない、あるいは非生産的な利用のほうが全体としては多かった一方で、学習者による差は大きく、学習志向の利用者ほど生成の依頼を概念の確認につなげる傾向がありました。Spearmanの相関からは、学習者特性はAIを使ったかどうかよりも、どのように使ったかにより強く関わることが示唆されました。プログラミング経験はコード生成への依存の低下と概念理解の利用の増加と結びつき、プログラミングの自己効力感は学習志向の利用と負の関連を示しました。多様な学習者に対して、概念の確認と検証を促す支援が必要であることを示しています。',
	},
	i5er93fwd2: {
		title: '問題解決における生成AI活用指導の効果：日本の中学校における事例研究',
		venue: 'International Conference on Learning Evidence and Analytics / 査読あり / オープンアクセス',
		summary:
			'本研究は、中学生の問題解決活動を支える生成AI（ChatGPT）を取り入れた指導の効果を検討しました。指導には、生成AIの基本的な使い方と、現実の問題解決場面への応用を含めました。ChatGPT Literacy Scale によるリテラシーの変化を測定した結果、すべての下位尺度で向上が見られました。また、プロンプトの質と利用パターンの分析から、生徒のAIとのやり取りがより洗練されたことが分かりました。これらの結果は、生成AIを用いた問題解決活動が、生徒のAIリテラシーの育成に寄与しうることを示唆しています。一方で、指導時間の制約、AIリテラシーの個人差、より多様な評価方法の必要性といった課題も明らかになりました。今後は、カリキュラムへの継続的なAIの統合、より深い評価のための学習分析の活用、多様な学習者に合わせた適応的な指導支援の設計が重要です。',
	},
};

const englishVenue: Record<string, string> = {
	wh59twk9leqo:
		'Lecture Notes in Computer Science (Artificial Intelligence in Education. AIED 2026) 309–317 / peer-reviewed',
	xctafg6fwmp7: 'The Proceedings of AI-CTE-STEM 2026 / peer-reviewed',
	i5er93fwd2: 'International Conference on Learning Evidence and Analytics / peer-reviewed / open access',
};

const venueNotes: Record<Locale, { peer: string; open: string }> = {
	ja: { peer: '査読あり', open: 'オープンアクセス' },
	en: { peer: 'peer-reviewed', open: 'open access' },
	ko: { peer: '동료 심사', open: '오픈 액세스' },
	zh: { peer: '同行评审', open: '开放获取' },
	fr: { peer: 'évalué par les pairs', open: 'accès libre' },
	ar: { peer: 'محكّم', open: 'وصول مفتوح' },
};

const localizeVenue = (item: Research, locale: Locale) => {
	const english = englishVenue[item.id] ?? item.venue;
	if (!english || locale === 'en') return english;
	const notes = venueNotes[locale];
	return english.replace('peer-reviewed', notes.peer).replace('open access', notes.open);
};

export const localizeResearch = (item: Research, locale: Locale): Research => {
	if (locale === 'ja' && ja[item.id]) {
		return { ...item, ...ja[item.id] };
	}

	return {
		...item,
		venue: localizeVenue(item, locale),
	};
};
