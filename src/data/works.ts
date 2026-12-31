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
		kind: {
			ja: 'Webアプリ：教育用',
			en: 'Educational web app',
			ko: '교육용 웹앱',
			zh: '教育用网页应用',
			fr: 'Application web éducative',
			ar: 'تطبيق ويب تعليمي',
		},
		summary: {
			ja: '授業で問いを読み、考えを書き、見比べるための教育用 Web アプリのモックです。',
			en: 'A web mock of an educational app for reading a question, writing a response, and comparing notes.',
			ko: '질문을 읽고 생각을 쓰고 비교하기 위한 교육용 웹앱 목업입니다.',
			zh: '用于阅读问题、写下想法并相互对照的教育网页应用样稿。',
			fr: 'Maquette d’une application éducative pour lire une question, écrire une réponse et comparer.',
			ar: 'نموذج لتطبيق تعليمي لقراءة سؤال وكتابة إجابة ومقارنة الملاحظات.',
		},
		detail: {
			ja: '画面は授業の流れに沿っています。今日の問い、短い読み物、回答欄、提出されたメモを静かに並べます。実装前の構成確認用です。',
			en: 'The screens follow a lesson: today’s question, a short reading, a response field, and a quiet list of submitted notes. This mock is for checking structure before implementation.',
			ko: '화면은 수업 흐름을 따릅니다. 오늘의 질문, 짧은 읽기, 답변란, 제출된 메모를 조용히 배치합니다. 구현 전 구성 확인용입니다.',
			zh: '界面顺着课堂流程排列：今日问题、短文、作答栏和已提交的笔记。用于实现前确认结构。',
			fr: 'Les écrans suivent le cours : la question du jour, une courte lecture, un champ de réponse et la liste des notes. Cette maquette sert à vérifier la structure avant l’implémentation.',
			ar: 'تتبع الشاشات مسار الدرس: سؤال اليوم، وقراءة قصيرة، وحقل للإجابة، وقائمة هادئة بالملاحظات المرسلة. هذا النموذج للتحقق من الترتيب قبل التنفيذ.',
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
			ja: 'AIリテラシー教育のプロジェクトサイトです。授業、ワークショップ、教員向けの入口を置いています。',
			en: 'Project site for AI literacy education, with entrances for lessons, workshops, and teachers.',
			ko: 'AI 리터러시 교육 프로젝트 사이트입니다. 수업, 워크숍, 교사용 입구를 둡니다.',
			zh: 'AI 素养教育项目网站，设有课程、工作坊和教师入口。',
			fr: 'Site du projet de littératie en IA, avec des entrées pour les cours, les ateliers et les enseignants.',
			ar: 'موقع مشروع لمحو الأمية في الذكاء الاصطناعي، مع مداخل للدروس وورش العمل والمعلمين.',
		},
		detail: {
			ja: '公開サイトは aiedu.jp です。ここには、トップの情報の置き方を確かめる Web モックを置いています。',
			en: 'The published site is aiedu.jp. The image here is a web mock for checking how the home page holds its information.',
			ko: '공개 사이트는 aiedu.jp 입니다. 여기 이미지는 첫 화면의 정보 배치를 확인하기 위한 웹 목업입니다.',
			zh: '公开网站是 aiedu.jp。这里的图像用于确认首页的信息布局。',
			fr: 'Le site publié est aiedu.jp. L’image ici est une maquette pour vérifier la tenue des informations en page d’accueil.',
			ar: 'الموقع المنشور هو aiedu.jp. الصورة هنا نموذج للتحقق من ترتيب المعلومات في الصفحة الرئيسية.',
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
			ja: 'NPO の公式サイトです。活動の紹介と連絡先を、短い文章で置いています。',
			en: 'Official site of the NPO, with a short introduction to its activities and contact.',
			ko: 'NPO 공식 사이트입니다. 활동 소개와 연락처를 짧은 글로 둡니다.',
			zh: 'NPO 官方网站，用短文介绍活动与联系方式。',
			fr: 'Site officiel de l’association, avec une courte présentation des activités et le contact.',
			ar: 'الموقع الرسمي للمنظمة غير الربحية، مع تعريف قصير بالأنشطة ووسيلة التواصل.',
		},
		detail: {
			ja: '公開サイトは upskillingjp.org です。モックでは、団体名、紹介、活動一覧、連絡の順だけを残しています。',
			en: 'The published site is upskillingjp.org. The mock keeps only the organization name, introduction, activity list, and contact.',
			ko: '공개 사이트는 upskillingjp.org 입니다. 목업에는 단체명, 소개, 활동 목록, 연락만 남깁니다.',
			zh: '公开网站是 upskillingjp.org。样稿只保留机构名、介绍、活动列表和联系。',
			fr: 'Le site publié est upskillingjp.org. La maquette ne garde que le nom, la présentation, la liste des activités et le contact.',
			ar: 'الموقع المنشور هو upskillingjp.org. يحتفظ النموذج باسم الجهة والتعريف وقائمة الأنشطة والتواصل فقط.',
		},
	},
	{
		id: 'yoyaku-note',
		title: 'Yoyaku note',
		image: '/images/works/yoyaku-note.webp',
		width: 900,
		height: 1600,
		kind: {
			ja: 'スマホWebアプリ',
			en: 'Mobile web app',
			ko: '모바일 웹앱',
			zh: '手机网页应用',
			fr: 'Application web mobile',
			ar: 'تطبيق ويب للهاتف',
		},
		summary: {
			ja: '予約メモを時刻順に置く、スマートフォン向け Web アプリのモックです。',
			en: 'A mobile web mock that keeps reservation notes in time order.',
			ko: '예약 메모를 시간순으로 두는 스마트폰용 웹앱 목업입니다.',
			zh: '按时间排列预约备忘的手机网页应用样稿。',
			fr: 'Maquette web mobile qui range les notes de réservation par heure.',
			ar: 'نموذج ويب للهاتف يرتب ملاحظات الحجز حسب الوقت.',
		},
		detail: {
			ja: '片手で開ける幅に合わせ、当日の枠、名前、人数、追記欄だけを置いています。実装前の画面確認用です。',
			en: 'Sized for one hand, the screen keeps the day’s slots, names, party size, and a field for a new note. This mock is for checking the screen before implementation.',
			ko: '한 손으로 여는 너비에 맞춰 당일 시간, 이름, 인원, 추가 칸만 둡니다. 구현 전 화면 확인용입니다.',
			zh: '按单手宽度只保留当天时段、姓名、人数和新增栏。用于实现前确认画面。',
			fr: 'Pensé pour une main, l’écran garde les créneaux du jour, les noms, le nombre de personnes et un champ pour une note. Cette maquette sert à vérifier l’écran avant l’implémentation.',
			ar: 'صُممت الشاشة ليد واحدة، وتحتفظ بمواعيد اليوم والأسماء وعدد الأشخاص وحقل لإضافة ملاحظة. هذا النموذج للتحقق من الشاشة قبل التنفيذ.',
		},
	},
];

export const getWork = (id: string) => works.find((item) => item.id === id) ?? null;
