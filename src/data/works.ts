import type { Locale } from '../library/i18n';

export type WorkMock = {
	id: string;
	title: string;
	date?: string;
	image: string;
	width: number;
	height: number;
	url?: string;
	kind: Record<Locale, string>;
	summary: Record<Locale, string>;
	detail: Record<Locale, string>;
};

export const works: WorkMock[] = [
	{
		id: 'cotoi',
		title: 'Cotoi',
		image: '/images/works/cotoi.webp',
		width: 1600,
		height: 1000,
		url: 'https://cotoi-aiedu-japan.web.app/',
		kind: {
			ja: 'Webアプリ',
			en: 'Web app',
			ko: '웹앱',
			zh: '网页应用',
			fr: 'Application web',
			ar: 'تطبيق ويب',
		},
		summary: {
			ja: '職業を選び、人とAIの役割を考えるための問いかけ型学習アプリです。',
			en: 'A question-led learning app for choosing an occupation and weighing human and AI roles.',
			ko: '직업을 고르고 사람과 AI의 역할을 생각하는 질문형 학습 앱입니다.',
			zh: '通过提问，选择职业并思考人与 AI 角色的学习应用。',
			fr: 'Application d’apprentissage par questions pour choisir un métier et penser les rôles humains et ceux de l’IA.',
			ar: 'تطبيق تعلّم قائم على الأسئلة لاختيار مهنة والتفكير في أدوار الإنسان والذكاء الاصطناعي.',
		},
		detail: {
			ja: 'aiEDU JAPAN のアプリケーションです。ログイン後、職業の選択、AIとの対話、学習の記録と振り返りができます。公開画面の入口では、「AIと生きることを考えよう」と呼びかけ、職業を選んで人とAIの役割を考える学習へ進みます。',
			en: 'An aiEDU JAPAN application. After signing in, learners choose an occupation, talk with AI, and review their notes. The entrance asks them to think about living with AI, then choose an occupation and consider human and AI roles.',
			ko: 'aiEDU JAPAN의 애플리케이션입니다. 로그인한 뒤 직업을 고르고, AI와 대화하며, 학습을 기록하고 돌아봅니다. 첫 화면은 AI와 살아가는 일을 생각하고, 직업을 골라 사람과 AI의 역할을 생각하도록 이끕니다.',
			zh: '这是 aiEDU JAPAN 的应用。登录后可以选择职业、与 AI 对话，并记录和回顾学习。入口页邀请学习者思考与 AI 共处，再选择职业并考虑人与 AI 的角色。',
			fr: 'Application d’aiEDU JAPAN. Après connexion, on choisit un métier, on dialogue avec l’IA, puis on relit ses notes. L’entrée invite à penser la vie avec l’IA, puis à choisir un métier et les rôles humains et ceux de l’IA.',
			ar: 'تطبيق لـ aiEDU JAPAN. بعد تسجيل الدخول يختار المتعلم مهنة ويتحاور مع الذكاء الاصطناعي ويراجع سجلّه. تدعو شاشة الدخول إلى التفكير في العيش مع الذكاء الاصطناعي، ثم اختيار مهنة والنظر في أدوار الإنسان والآلة.',
		},
	},
	{
		id: 'aiedu-japan',
		title: 'aiEDU JAPAN',
		date: '2026-01-01',
		image: '/images/works/aiedu-japan.webp',
		width: 1600,
		height: 1000,
		url: 'https://aiedu.jp/',
		kind: {
			ja: 'Webサイト',
			en: 'Website',
			ko: '웹사이트',
			zh: '网站',
			fr: 'Site web',
			ar: 'موقع ويب',
		},
		summary: {
			ja: 'AI時代に生きる力を届ける、aiEDU JAPAN のプロジェクトサイトです。',
			en: 'Project site of aiEDU JAPAN, for the skills needed to live in the AI era.',
			ko: 'AI 시대를 살아가는 힘을 전하는 aiEDU JAPAN의 프로젝트 사이트입니다.',
			zh: 'aiEDU JAPAN 的项目网站，传递在 AI 时代生活所需的能力。',
			fr: 'Site du projet aiEDU JAPAN, pour les compétences nécessaires à l’ère de l’IA.',
			ar: 'موقع مشروع aiEDU JAPAN للمهارات اللازمة للعيش في عصر الذكاء الاصطناعي.',
		},
		detail: {
			ja: 'aiedu.jp では、「AI時代に生きていく力を、全ての人々へ」を掲げ、小中高・大学向けの授業、ワークショップ、教員研修、企業研修を案内しています。学校で授業に使う入口、導入の相談、公開中の問いから自分で学ぶ入口があり、教材の実践は note でも公開されています。運営は NPO法人学び足しデザイン工房で、米国の非営利団体 aiEDU と連携しています。',
			en: 'On aiedu.jp, aiEDU JAPAN offers lessons for schools and universities, workshops, teacher training, and company training under the line “Empowering all people with the skills to thrive in the AI era.” Visitors can start from classroom use, school adoption, or open questions for self-study. Classroom notes are also published on note. The project is run by the NPO Upskilling Design Studio, in partnership with the U.S. nonprofit aiEDU.',
			ko: 'aiedu.jp 는 “AI 시대를 살아갈 힘을 모든 사람에게”를 내걸고, 학교와 대학 수업, 워크숍, 교사 연수, 기업 연수를 안내합니다. 수업 활용, 학교 도입, 공개된 질문으로 스스로 배우는 입구가 있고, 수업 기록은 note에도 올라갑니다. 운영은 NPO법인 Upskilling Design Studio이며, 미국 비영리 단체 aiEDU와 협력합니다.',
			zh: 'aiedu.jp 以“把在 AI 时代生活的能力带给所有人”为主旨，介绍面向中小学和大学的课程、工作坊、教师研修与企业研修。访客可以从课堂使用、学校导入，或公开问题自学进入。课堂实践也发布在 note。项目由非营利组织 Upskilling Design Studio 运营，并与美国非营利机构 aiEDU 合作。',
			fr: 'Sur aiedu.jp, aiEDU JAPAN présente des cours pour les écoles et universités, des ateliers, des formations d’enseignants et d’entreprises, sous la formule « Empowering all people with the skills to thrive in the AI era ». On peut entrer par l’usage en classe, l’adoption par l’école, ou des questions ouvertes. Les pratiques de classe sont aussi publiées sur note. Le projet est porté par l’association Upskilling Design Studio, avec l’organisation américaine aiEDU.',
			ar: 'يعرض aiedu.jp دروسًا للمدارس والجامعات وورش عمل وتدريبًا للمعلمين والشركات تحت شعار تمكين الجميع بالمهارات اللازمة لعصر الذكاء الاصطناعي. يمكن البدء من الاستخدام الصفي أو إدخال المدرسة أو أسئلة مفتوحة للتعلم الذاتي. تُنشر ممارسات الصف أيضًا على note. يدير المشروع منظمة Upskilling Design Studio بالشراكة مع منظمة aiEDU الأمريكية غير الربحية.',
		},
	},
	{
		id: 'upskilling',
		title: 'NPO法人学び足しデザイン工房',
		date: '2024-09-01',
		image: '/images/works/upskilling.webp',
		width: 1600,
		height: 1000,
		url: 'https://upskillingjp.org/',
		kind: {
			ja: 'Webサイト',
			en: 'Website',
			ko: '웹사이트',
			zh: '网站',
			fr: 'Site web',
			ar: 'موقع ويب',
		},
		summary: {
			ja: '「学び足し」を掲げる、NPO法人学び足しデザイン工房の公式サイトです。',
			en: 'Official site of the NPO Upskilling Design Studio, built around the idea of upskilling.',
			ko: '‘배움을 더한다’는 생각을 내건 NPO법인 Upskilling Design Studio의 공식 사이트입니다.',
			zh: '非营利组织 Upskilling Design Studio 的官方网站，主张在既有学习上继续添加新知。',
			fr: 'Site officiel de l’association Upskilling Design Studio, autour de l’idée d’ajouter des apprentissages.',
			ar: 'الموقع الرسمي لمنظمة Upskilling Design Studio، ويتمحور حول إضافة تعلّم جديد إلى ما سبق.',
		},
		detail: {
			ja: 'upskillingjp.org は、「Upskilling for all」を掲げています。学び足しは、これまでの知識を捨てずに科学技術の新しい学びを足していく考え方で、リスキリングとの違いも説明しています。活動方針は教材の開発・研究、学習環境デザイナーの育成、情報基盤の構築です。活動として aiEDU JAPAN と学習環境デザインの研究を紹介し、事業報告と決算、役員、問い合わせと寄付の案内を置いています。所在地は北海道函館市です。',
			en: 'upskillingjp.org opens with “Upskilling for all.” Upskilling here means adding new knowledge in science and technology without discarding what someone already knows, and the site contrasts this with reskilling. Its stated work is developing learning materials, cultivating designers of learning environments, and building information infrastructure. The site introduces aiEDU JAPAN and research on learning environments, and publishes activity reports, accounts, officers, and ways to contact or donate. The organization is based in Hakodate, Hokkaido.',
			ko: 'upskillingjp.org 는 “Upskilling for all”을 내겁니다. 여기서 말하는 배움의 추가는 기존 지식을 버리지 않고 과학기술의 새 배움을 더하는 일이며, 리스킬링과의 차이도 설명합니다. 활동 방침은 교재 개발과 연구, 학습 환경 디자이너 양성, 정보 기반 구축입니다. aiEDU JAPAN과 학습 환경 디자인 연구를 소개하고, 사업 보고와 결산, 임원, 문의와 기부 안내를 둡니다. 소재지는 홋카이도 하코다테시입니다.',
			zh: 'upskillingjp.org 以 “Upskilling for all” 开篇。这里的“学び足し”指不丢弃既有知识，继续加入科学技术的新学习，并说明它与技能替换的不同。方针包括教材开发与研究、学习环境设计师培养，以及信息基础建设。网站介绍 aiEDU JAPAN 与学习环境设计研究，并公布事业报告、决算、理事名单，以及联系与捐赠方式。所在地是北海道函馆市。',
			fr: 'upskillingjp.org s’ouvre sur « Upskilling for all ». L’upskilling y désigne l’ajout de savoirs scientifiques et techniques sans rejeter ce qui est déjà acquis, et le site le distingue du reskilling. Les axes sont la conception de ressources, la formation de designers d’environnements d’apprentissage, et l’infrastructure d’information. Le site présente aiEDU JAPAN et la recherche sur ces environnements, ainsi que les rapports, les comptes, les responsables, le contact et les dons. L’organisation est basée à Hakodate, Hokkaido.',
			ar: 'يفتتح upskillingjp.org بعبارة “Upskilling for all”. والمقصود هنا إضافة معرفة جديدة في العلوم والتقنية من دون التخلي عما سبق، مع توضيح الفرق عن إعادة التأهيل. محاور العمل هي تطوير المواد التعليمية، وإعداد مصممي بيئات التعلم، وبناء البنية المعلوماتية. يعرّف الموقع بـ aiEDU JAPAN وببحث بيئات التعلم، وينشر تقارير النشاط والحسابات وأسماء المسؤولين وسبل التواصل والتبرع. مقر المنظمة في هاكوداته بهوكايدو.',
		},
	},
	{
		id: 'yoyaku-note',
		title: 'Yoyaku Note',
		image: '/images/works/yoyaku-note.webp',
		width: 1600,
		height: 1000,
		url: 'https://yoyakunotebackend--yoyaku-note.asia-east1.hosted.app/',
		kind: {
			ja: 'Webアプリ',
			en: 'Web app',
			ko: '웹앱',
			zh: '网页应用',
			fr: 'Application web',
			ar: 'تطبيق ويب',
		},
		summary: {
			ja: '美容室の予約を、お客様と店員の両方から扱える Web アプリです。',
			en: 'A web app for salon booking, used by both customers and staff.',
			ko: '미용실 예약을 손님과 직원 모두 다룰 수 있는 웹앱입니다.',
			zh: '供顾客和店员共同处理美发店预约的网页应用。',
			fr: 'Application web de réservation pour salon, utilisée par les clients et l’équipe.',
			ar: 'تطبيق ويب لحجز مواعيد الصالون يستخدمه الزبائن والموظفون.',
		},
		detail: {
			ja: 'Yoyaku Note は、美容室向けの予約管理アプリです。トップでは「予約だけ、シンプルに。」と案内し、お客様は予約ページから予約し、店員はログイン後の管理画面で予定を確認します。使い方ガイドは、客用と店員用に分かれています。お客様は店舗ごとの予約 URL から予約でき、店員はタイムラインで予定を管理します。',
			en: 'Yoyaku Note is a booking app for hair salons. The entrance says booking should stay simple: customers reserve from the booking page, and staff review the schedule after signing in. The guide is split into a customer path and a staff path. Customers book from a shop-specific URL, and staff manage the day on a timeline.',
			ko: 'Yoyaku Note는 미용실용 예약 관리 앱입니다. 첫 화면은 예약만 단순하게 두고, 손님은 예약 페이지에서 예약하며 직원은 로그인 뒤 관리 화면에서 일정을 확인합니다. 사용 가이드는 손님용과 직원용으로 나뉩니다. 손님은 매장별 예약 주소로 예약하고, 직원은 타임라인에서 일정을 관리합니다.',
			zh: 'Yoyaku Note 是面向美发店的预约管理应用。首页写明只把预约做简单：顾客从预约页预约，店员登录后在管理画面确认日程。使用指南分为顾客用和店员用。顾客通过各店铺的预约地址预约，店员在时间轴上管理日程。',
			fr: 'Yoyaku Note est une application de réservation pour salons. L’entrée indique que la réservation doit rester simple : le client réserve depuis la page dédiée, et l’équipe consulte le planning après connexion. Le guide distingue le parcours client et le parcours équipe. Le client réserve depuis l’adresse propre au salon, et l’équipe suit la journée sur une timeline.',
			ar: 'Yoyaku Note تطبيق لإدارة حجوزات الصالون. تقول شاشة الدخول إن الحجز يجب أن يبقى بسيطًا: يحجز الزبون من صفحة الحجز، ويراجع الموظف الجدول بعد تسجيل الدخول. ينقسم الدليل إلى مسار للزبون ومسار للموظف. يحجز الزبون من رابط خاص بالمتجر، ويدير الموظف اليوم على خط زمني.',
		},
	},
];

export const getWork = (id: string) => works.find((item) => item.id === id) ?? null;
