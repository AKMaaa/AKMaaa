import { withBase } from './paths';

export const locales = ['ja', 'en', 'ko', 'zh', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const prefixedLocales = ['en', 'ko', 'zh', 'fr', 'ar'] as const;
export type PrefixedLocale = (typeof prefixedLocales)[number];

export const localeLabels: Record<Locale, string> = {
	ja: 'ja',
	en: 'en',
	ko: 'ko',
	zh: 'zh',
	fr: 'fr',
	ar: 'ar',
};

export const htmlLang: Record<Locale, string> = {
	ja: 'ja',
	en: 'en',
	ko: 'ko',
	zh: 'zh-Hans',
	fr: 'fr',
	ar: 'ar-SA',
};

export const htmlDir: Record<Locale, 'ltr' | 'rtl'> = {
	ja: 'ltr',
	en: 'ltr',
	ko: 'ltr',
	zh: 'ltr',
	fr: 'ltr',
	ar: 'rtl',
};

export type NavKey =
	| 'news'
	| 'research'
	| 'works'
	| 'photographs'
	| 'hobbies'
	| 'profile'
	| 'contact'
	| 'search';

export const navLabels: Record<Locale, Record<NavKey, string>> = {
	ja: {
		news: 'ニュース',
		research: '研究',
		works: '作品',
		photographs: '写真',
		hobbies: '趣味',
		profile: 'プロフィール',
		contact: '連絡',
		search: '検索',
	},
	en: {
		news: 'news',
		research: 'research',
		works: 'works',
		photographs: 'photographs',
		hobbies: 'hobbies',
		profile: 'profile',
		contact: 'contact',
		search: 'search',
	},
	ko: {
		news: '소식',
		research: '연구',
		works: '작품',
		photographs: '사진',
		hobbies: '취미',
		profile: '프로필',
		contact: '연락',
		search: '검색',
	},
	zh: {
		news: '动态',
		research: '研究',
		works: '作品',
		photographs: '照片',
		hobbies: '兴趣',
		profile: '简介',
		contact: '联系',
		search: '搜索',
	},
	fr: {
		news: 'actualités',
		research: 'recherche',
		works: 'réalisations',
		photographs: 'photographies',
		hobbies: 'loisirs',
		profile: 'profil',
		contact: 'contact',
		search: 'chercher',
	},
	ar: {
		news: 'الأخبار',
		research: 'الأبحاث',
		works: 'الأعمال',
		photographs: 'الصور',
		hobbies: 'الهوايات',
		profile: 'الملف',
		contact: 'التواصل',
		search: 'البحث',
	},
};

export const isLocale = (value: string | undefined): value is Locale =>
	Boolean(value && (locales as readonly string[]).includes(value));

export const isPrefixedLocale = (value: string | undefined): value is PrefixedLocale =>
	Boolean(value && (prefixedLocales as readonly string[]).includes(value));

const stripBase = (pathname: string) => {
	const base = import.meta.env.BASE_URL || '/';
	if (pathname.startsWith(base)) return `/${pathname.slice(base.length)}`;
	return pathname.startsWith('/') ? pathname : `/${pathname}`;
};

export const localeFromPathname = (pathname: string): Locale => {
	const path = stripBase(pathname);
	const first = path.split('/').filter(Boolean)[0];
	return isPrefixedLocale(first) ? first : 'ja';
};

export const pathWithoutLocale = (pathname: string) => {
	const path = stripBase(pathname);
	const parts = path.split('/').filter(Boolean);
	if (isPrefixedLocale(parts[0])) parts.shift();
	return `/${parts.join('/')}${path.endsWith('/') || parts.length === 0 ? '/' : ''}`.replace(
		/\/+$/,
		(match) => (match ? '/' : ''),
	);
};

export const localePath = (locale: Locale, path: string) => {
	const normalized = path.startsWith('/') ? path : `/${path}`;
	if (locale === 'ja') return withBase(normalized);
	if (normalized === '/') return withBase(`/${locale}/`);
	return withBase(`/${locale}${normalized}`);
};

export const switchLocaleHref = (pathname: string, next: Locale) => {
	const bare = pathWithoutLocale(pathname);
	const clean = bare === '//' ? '/' : bare;
	return localePath(next, clean === '' ? '/' : clean);
};

type Dict = {
	siteDescription: string;
	homeAlt: string;
	homeCaption: string;
	newsDescription: string;
	researchDescription: string;
	researchLead: string;
	researchLeadEnd: string;
	researchMap: string;
	worksDescription: string;
	worksLead: string;
	photographsDescription: string;
	hobbiesDescription: string;
	profileDescription: string;
	contactDescription: string;
	searchDescription: string;
	empty: string;
	emptyCategory: string;
	filterAll: string;
	filterNews: string;
	relatedLink: string;
	paperLink: string;
	siteLink: string;
	repoLink: string;
	backNews: string;
	backResearch: string;
	backWorks: string;
	older: string;
	newer: string;
	searchLabel: string;
	searchPlaceholder: string;
	searchEmpty: string;
	searchHint: string;
	notFoundTitle: string;
	notFoundBody: string;
	notFoundHome: string;
	contactSent: string;
	contactError: string;
	contactName: string;
	contactEmail: string;
	contactMessage: string;
	contactSend: string;
	contactSending: string;
	contactAuthFail: string;
	contactNetwork: string;
	contactTurnstile: string;
	careerAll: string;
	careerEmployment: string;
	careerParttime: string;
	careerInternship: string;
	careerSide: string;
	careerEducation: string;
	profileLead: string;
	categoryResearch: string;
	categoryPersonal: string;
	mockNote: string;
	openSite: string;
	menuClose: string;
	menuOpen: string;
	langNav: string;
};

const dictionaries: Record<Locale, Dict> = {
	ja: {
		siteDescription: '前田 祥（Maeda Akira）のポートフォリオ',
		homeAlt: '煙のような表現の紫陽花',
		homeCaption: 'Hydrangea',
		newsDescription: 'Maeda Akira の短いお知らせ・活動報告',
		researchDescription: 'Maeda Akira の学会発表・研究・論文',
		researchLead:
			'科学コミュニケーション、教育工学、情報工学。AIリテラシーや対話型ワークショップ、LLMエージェントのデザインなどに取り組んでいます。詳細な業績一覧は',
		researchLeadEnd: ' を参照してください。',
		researchMap: 'researchmap',
		worksDescription: 'Maeda Akira のアプリケーションと Web 作品',
		worksLead: '公開中のサイトと、画面構成を確かめるための Web モックです。',
		photographsDescription: 'Maeda Akira の写真',
		hobbiesDescription: 'Maeda Akira の趣味',
		profileDescription: '前田 祥（Maeda Akira）のプロフィール',
		contactDescription: '前田 祥（Maeda Akira）への連絡先',
		searchDescription: 'Maeda Akira のサイト内検索',
		empty: '投稿がまだありません',
		emptyCategory: 'このカテゴリの投稿はまだありません',
		filterAll: 'すべて',
		filterNews: 'カテゴリで絞り込む',
		relatedLink: '関連リンク',
		paperLink: '論文を見る',
		siteLink: 'サイト',
		repoLink: 'リポジトリ',
		backNews: '← ニュース',
		backResearch: '← 研究',
		backWorks: '← 作品',
		older: '前へ',
		newer: '次へ',
		searchLabel: '検索',
		searchPlaceholder: 'ことばで探す',
		searchEmpty: '一致するページはありません',
		searchHint: 'タイトルと本文から探します。',
		notFoundTitle: 'ページが見つかりません',
		notFoundBody: 'アドレスが変わったか、ページがありません。',
		notFoundHome: 'ホーム',
		contactSent: 'メッセージを受け付けました。ありがとうございます。',
		contactError: '送信に失敗しました。時間をおいて再度お試しください。またはメールでご連絡ください。',
		contactName: 'name',
		contactEmail: 'email',
		contactMessage: 'message',
		contactSend: 'send',
		contactSending: '送信しています…',
		contactAuthFail: '認証に失敗しました。ページを再読み込みして再度お試しください。',
		contactNetwork: '送信に失敗しました。ネットワークを確認して再度お試しください。',
		contactTurnstile: 'Turnstile 未設定です。',
		careerAll: 'すべて',
		careerEmployment: '新卒入社',
		careerParttime: 'アルバイト',
		careerInternship: 'インターン',
		careerSide: 'サイド',
		careerEducation: '学歴',
		profileLead:
			'システム情報科学を背景に、教育・コミュニケーション・Web に関わる制作と実践をしています。本業は Fintech、並行して NPO での教育・広報にも関わっています。',
		categoryResearch: '研究',
		categoryPersonal: '私的なニュース',
		mockNote: 'Web mock',
		openSite: 'サイトを見る',
		menuClose: 'メニューを閉じる',
		menuOpen: 'メニュー',
		langNav: '言語',
	},
	en: {
		siteDescription: 'Portfolio of Maeda Akira',
		homeAlt: 'Hydrangea rendered like smoke',
		homeCaption: 'Hydrangea',
		newsDescription: 'Short notes and activity reports by Maeda Akira',
		researchDescription: 'Conference papers and research by Maeda Akira',
		researchLead:
			'Science communication, educational technology, and information engineering. Work includes AI literacy, dialogue workshops, and LLM agent design. A full list is on',
		researchLeadEnd: '.',
		researchMap: 'researchmap',
		worksDescription: 'Applications and websites by Maeda Akira',
		worksLead: 'Published sites and web mocks used to check screen structure.',
		photographsDescription: 'Photographs by Maeda Akira',
		hobbiesDescription: 'Notes on the hobbies of Maeda Akira',
		profileDescription: 'Profile of Maeda Akira',
		contactDescription: 'Contact Maeda Akira',
		searchDescription: 'Search the site of Maeda Akira',
		empty: 'No posts yet',
		emptyCategory: 'No posts in this category yet',
		filterAll: 'all',
		filterNews: 'Filter by category',
		relatedLink: 'Related link',
		paperLink: 'Read the paper',
		siteLink: 'site',
		repoLink: 'repository',
		backNews: '← news',
		backResearch: '← research',
		backWorks: '← works',
		older: 'older',
		newer: 'newer',
		searchLabel: 'search',
		searchPlaceholder: 'Search by word',
		searchEmpty: 'No matching pages',
		searchHint: 'Search looks through titles and page text.',
		notFoundTitle: 'Page not found',
		notFoundBody: 'The address may have changed, or the page is not here.',
		notFoundHome: 'home',
		contactSent: 'Thank you. The message was received.',
		contactError: 'The message could not be sent. Please try again later, or write by email.',
		contactName: 'name',
		contactEmail: 'email',
		contactMessage: 'message',
		contactSend: 'send',
		contactSending: 'Sending…',
		contactAuthFail: 'Verification failed. Reload the page and try again.',
		contactNetwork: 'Sending failed. Check the network and try again.',
		contactTurnstile: 'Turnstile is not configured.',
		careerAll: 'all',
		careerEmployment: 'employment',
		careerParttime: 'part-time',
		careerInternship: 'internship',
		careerSide: 'side',
		careerEducation: 'education',
		profileLead:
			'With a background in systems and information science, I work across education, communication, and the web. My main role is in fintech, and I also work on education and communications with an NPO.',
		categoryResearch: 'Research',
		categoryPersonal: 'Personal',
		mockNote: 'Web mock',
		openSite: 'Open the site',
		menuClose: 'Close menu',
		menuOpen: 'menu',
		langNav: 'Language',
	},
	ko: {
		siteDescription: 'Maeda Akira의 포트폴리오',
		homeAlt: '연기처럼 표현된 수국',
		homeCaption: 'Hydrangea',
		newsDescription: 'Maeda Akira의 짧은 소식과 활동 기록',
		researchDescription: 'Maeda Akira의 학회 발표와 연구',
		researchLead:
			'과학 커뮤니케이션, 교육공학, 정보공학. AI 리터러시, 대화형 워크숍, LLM 에이전트 디자인을 다룹니다. 자세한 업적은',
		researchLeadEnd: '에서 볼 수 있습니다.',
		researchMap: 'researchmap',
		worksDescription: 'Maeda Akira의 애플리케이션과 웹 작업',
		worksLead: '공개 중인 사이트와 화면 구성을 확인하기 위한 웹 목업입니다.',
		photographsDescription: 'Maeda Akira의 사진',
		hobbiesDescription: 'Maeda Akira의 취미',
		profileDescription: 'Maeda Akira의 프로필',
		contactDescription: 'Maeda Akira에게 연락하기',
		searchDescription: 'Maeda Akira 사이트 검색',
		empty: '아직 글이 없습니다',
		emptyCategory: '이 분류의 글은 아직 없습니다',
		filterAll: '전체',
		filterNews: '분류로 거르기',
		relatedLink: '관련 링크',
		paperLink: '논문 보기',
		siteLink: 'site',
		repoLink: 'repository',
		backNews: '← 소식',
		backResearch: '← 연구',
		backWorks: '← 작품',
		older: '이전',
		newer: '다음',
		searchLabel: '검색',
		searchPlaceholder: '단어로 찾기',
		searchEmpty: '맞는 페이지가 없습니다',
		searchHint: '제목과 본문에서 찾습니다.',
		notFoundTitle: '페이지를 찾을 수 없습니다',
		notFoundBody: '주소가 바뀌었거나 페이지가 없습니다.',
		notFoundHome: '홈',
		contactSent: '메시지를 받았습니다. 감사합니다.',
		contactError: '보내지 못했습니다. 잠시 후 다시 시도하거나 메일로 연락해 주세요.',
		contactName: 'name',
		contactEmail: 'email',
		contactMessage: 'message',
		contactSend: 'send',
		contactSending: '보내는 중…',
		contactAuthFail: '인증에 실패했습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요.',
		contactNetwork: '전송에 실패했습니다. 네트워크를 확인한 뒤 다시 시도해 주세요.',
		contactTurnstile: 'Turnstile이 설정되지 않았습니다.',
		careerAll: '전체',
		careerEmployment: '취업',
		careerParttime: '아르바이트',
		careerInternship: '인턴',
		careerSide: '사이드',
		careerEducation: '학력',
		profileLead:
			'시스템 정보과학을 바탕으로 교육, 커뮤니케이션, 웹에 관한 제작과 실천을 하고 있습니다. 본업은 핀테크이며, NPO에서 교육과 홍보에도 관여합니다.',
		categoryResearch: '연구',
		categoryPersonal: '개인 소식',
		mockNote: 'Web mock',
		openSite: '사이트 보기',
		menuClose: '메뉴 닫기',
		menuOpen: '메뉴',
		langNav: '언어',
	},
	zh: {
		siteDescription: 'Maeda Akira 的作品集',
		homeAlt: '如烟般呈现的绣球花',
		homeCaption: 'Hydrangea',
		newsDescription: 'Maeda Akira 的简短动态',
		researchDescription: 'Maeda Akira 的会议论文与研究',
		researchLead:
			'科学传播、教育技术与信息工程。关注 AI 素养、对话式工作坊和 LLM 智能体设计。完整成果见',
		researchLeadEnd: '。',
		researchMap: 'researchmap',
		worksDescription: 'Maeda Akira 的应用与网站作品',
		worksLead: '已公开的网站，以及用于确认界面结构的网页样稿。',
		photographsDescription: 'Maeda Akira 的照片',
		hobbiesDescription: 'Maeda Akira 的兴趣',
		profileDescription: 'Maeda Akira 的简介',
		contactDescription: '联系 Maeda Akira',
		searchDescription: '搜索 Maeda Akira 的网站',
		empty: '暂无内容',
		emptyCategory: '该分类暂无内容',
		filterAll: '全部',
		filterNews: '按分类筛选',
		relatedLink: '相关链接',
		paperLink: '查看论文',
		siteLink: 'site',
		repoLink: 'repository',
		backNews: '← 动态',
		backResearch: '← 研究',
		backWorks: '← 作品',
		older: '较旧',
		newer: '较新',
		searchLabel: '搜索',
		searchPlaceholder: '按词语搜索',
		searchEmpty: '没有匹配的页面',
		searchHint: '从标题和正文中查找。',
		notFoundTitle: '找不到页面',
		notFoundBody: '地址可能已更改，或页面不存在。',
		notFoundHome: '首页',
		contactSent: '已收到留言，谢谢。',
		contactError: '发送失败。请稍后再试，或改用邮件联系。',
		contactName: 'name',
		contactEmail: 'email',
		contactMessage: 'message',
		contactSend: 'send',
		contactSending: '正在发送…',
		contactAuthFail: '验证失败。请刷新页面后重试。',
		contactNetwork: '发送失败。请检查网络后重试。',
		contactTurnstile: '尚未配置 Turnstile。',
		careerAll: '全部',
		careerEmployment: '就职',
		careerParttime: '兼职',
		careerInternship: '实习',
		careerSide: '兼职项目',
		careerEducation: '学历',
		profileLead:
			'以系统信息科学为背景，从事教育、传播与网页相关的制作和实践。本职在金融科技，同时也参与 NPO 的教育与宣传。',
		categoryResearch: '研究',
		categoryPersonal: '个人动态',
		mockNote: 'Web mock',
		openSite: '查看网站',
		menuClose: '关闭菜单',
		menuOpen: '菜单',
		langNav: '语言',
	},
	fr: {
		siteDescription: 'Portfolio de Maeda Akira',
		homeAlt: 'Hortensia rendu comme une fumée',
		homeCaption: 'Hydrangea',
		newsDescription: 'Notes brèves et activités de Maeda Akira',
		researchDescription: 'Articles et recherches de Maeda Akira',
		researchLead:
			'Communication scientifique, technologies éducatives et ingénierie de l’information. Les travaux portent sur la littératie en IA, les ateliers de dialogue et le design d’agents LLM. La liste complète est sur',
		researchLeadEnd: '.',
		researchMap: 'researchmap',
		worksDescription: 'Applications et sites de Maeda Akira',
		worksLead: 'Sites publiés et maquettes web pour vérifier la structure des écrans.',
		photographsDescription: 'Photographies de Maeda Akira',
		hobbiesDescription: 'Loisirs de Maeda Akira',
		profileDescription: 'Profil de Maeda Akira',
		contactDescription: 'Contacter Maeda Akira',
		searchDescription: 'Recherche sur le site de Maeda Akira',
		empty: 'Aucun contenu pour le moment',
		emptyCategory: 'Aucun contenu dans cette catégorie',
		filterAll: 'tout',
		filterNews: 'Filtrer par catégorie',
		relatedLink: 'Lien associé',
		paperLink: 'Lire l’article',
		siteLink: 'site',
		repoLink: 'repository',
		backNews: '← actualités',
		backResearch: '← recherche',
		backWorks: '← réalisations',
		older: 'précédent',
		newer: 'suivant',
		searchLabel: 'chercher',
		searchPlaceholder: 'Chercher un mot',
		searchEmpty: 'Aucune page correspondante',
		searchHint: 'La recherche porte sur les titres et le texte.',
		notFoundTitle: 'Page introuvable',
		notFoundBody: 'L’adresse a peut-être changé, ou la page n’existe pas.',
		notFoundHome: 'accueil',
		contactSent: 'Merci. Le message a bien été reçu.',
		contactError: 'L’envoi a échoué. Réessayez plus tard, ou écrivez par e-mail.',
		contactName: 'name',
		contactEmail: 'email',
		contactMessage: 'message',
		contactSend: 'send',
		contactSending: 'Envoi…',
		contactAuthFail: 'La vérification a échoué. Rechargez la page et réessayez.',
		contactNetwork: 'L’envoi a échoué. Vérifiez le réseau et réessayez.',
		contactTurnstile: 'Turnstile n’est pas configuré.',
		careerAll: 'tout',
		careerEmployment: 'emploi',
		careerParttime: 'temps partiel',
		careerInternship: 'stage',
		careerSide: 'activité',
		careerEducation: 'études',
		profileLead:
			'Formé en sciences des systèmes et de l’information, je travaille sur l’éducation, la communication et le web. Mon activité principale est la fintech, et je participe aussi à l’éducation et à la communication d’une association.',
		categoryResearch: 'Recherche',
		categoryPersonal: 'Personnel',
		mockNote: 'Web mock',
		openSite: 'Voir le site',
		menuClose: 'Fermer le menu',
		menuOpen: 'menu',
		langNav: 'Langue',
	},
	ar: {
		siteDescription: 'ملف أعمال Maeda Akira',
		homeAlt: 'زهرة كوبية مرسومة كالدخان',
		homeCaption: 'Hydrangea',
		newsDescription: 'ملاحظات قصيرة وتقارير نشاط لـ Maeda Akira',
		researchDescription: 'أبحاث وأوراق مؤتمرات لـ Maeda Akira',
		researchLead:
			'التواصل العلمي وتقنيات التعليم وهندسة المعلومات. يشمل العمل محو الأمية في الذكاء الاصطناعي وورش الحوار وتصميم وكلاء النماذج اللغوية. القائمة الكاملة في',
		researchLeadEnd: '.',
		researchMap: 'researchmap',
		worksDescription: 'تطبيقات ومواقع Maeda Akira',
		worksLead: 'مواقع منشورة ونماذج ويب للتحقق من ترتيب الشاشات.',
		photographsDescription: 'صور Maeda Akira',
		hobbiesDescription: 'هوايات Maeda Akira',
		profileDescription: 'ملف Maeda Akira',
		contactDescription: 'التواصل مع Maeda Akira',
		searchDescription: 'البحث في موقع Maeda Akira',
		empty: 'لا توجد منشورات بعد',
		emptyCategory: 'لا توجد منشورات في هذا التصنيف بعد',
		filterAll: 'الكل',
		filterNews: 'التصفية حسب التصنيف',
		relatedLink: 'رابط ذو صلة',
		paperLink: 'قراءة الورقة',
		siteLink: 'الموقع',
		repoLink: 'المستودع',
		backNews: 'الأخبار →',
		backResearch: 'الأبحاث →',
		backWorks: 'الأعمال →',
		older: 'الأقدم',
		newer: 'الأحدث',
		searchLabel: 'البحث',
		searchPlaceholder: 'ابحث بكلمة',
		searchEmpty: 'لا توجد صفحات مطابقة',
		searchHint: 'يشمل البحث العناوين ونص الصفحات.',
		notFoundTitle: 'الصفحة غير موجودة',
		notFoundBody: 'ربما تغيّر العنوان، أو أن الصفحة ليست هنا.',
		notFoundHome: 'الرئيسية',
		contactSent: 'شكرًا. وصلت الرسالة.',
		contactError: 'تعذر إرسال الرسالة. حاول لاحقًا، أو راسل عبر البريد.',
		contactName: 'الاسم',
		contactEmail: 'البريد',
		contactMessage: 'الرسالة',
		contactSend: 'إرسال',
		contactSending: 'جارٍ الإرسال…',
		contactAuthFail: 'فشل التحقق. أعد تحميل الصفحة وحاول مرة أخرى.',
		contactNetwork: 'فشل الإرسال. تحقق من الشبكة وحاول مرة أخرى.',
		contactTurnstile: 'لم يتم إعداد Turnstile.',
		careerAll: 'الكل',
		careerEmployment: 'توظيف',
		careerParttime: 'عمل جزئي',
		careerInternship: 'تدريب',
		careerSide: 'عمل جانبي',
		careerEducation: 'تعليم',
		profileLead:
			'بخلفية في علوم النظم والمعلومات، أعمل في التعليم والتواصل والويب. عملي الأساسي في التقنية المالية، وأشارك أيضًا في التعليم والتواصل مع منظمة غير ربحية.',
		categoryResearch: 'بحث',
		categoryPersonal: 'شخصي',
		mockNote: 'نموذج ويب',
		openSite: 'فتح الموقع',
		menuClose: 'إغلاق القائمة',
		menuOpen: 'القائمة',
		langNav: 'اللغة',
	},
};

export const t = (locale: Locale): Dict => dictionaries[locale];

export const categoryLabel = (locale: Locale, category?: string) => {
	if (!category) return '';
	const copy = t(locale);
	if (category === '研究') return copy.categoryResearch;
	if (category === '私的なニュース') return copy.categoryPersonal;
	return category;
};

export const dateLocale: Record<Locale, string> = {
	ja: 'ja-JP',
	en: 'en-US',
	ko: 'ko-KR',
	zh: 'zh-CN',
	fr: 'fr-FR',
	ar: 'ar-SA',
};
