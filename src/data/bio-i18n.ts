import type { CareerItem, CareerType } from './bio';
import type { Locale } from '../library/i18n';

type CareerCopy = {
	role: string;
	org: string;
	note?: string;
};

const enOrgs: Record<string, string> = {
	'シンプレクス・ホールディングス株式会社': 'Simplex Holdings, Inc.',
	'特定非営利活動法人 学び足しデザイン工房': 'Upskilling Design Studio',
	'ハコレコドットコム株式会社': 'Hakoreco.com Inc.',
	'株式会社オープンハート': 'OpenHeart Inc.',
	'株式会社サイバーエージェント': 'CyberAgent, Inc.',
	'ソニーセミコンダクタソリューションズ株式会社': 'Sony Semiconductor Solutions Corporation',
	'株式会社ナビタイムジャパン': 'NAVITIME JAPAN Co., Ltd.',
	'日本アイ・ビー・エム株式会社': 'IBM Japan, Ltd.',
	'株式会社船井総合研究所': 'Funai Soken Holdings Inc.',
	'公立はこだて未来大学大学院': 'Future University Hakodate, Graduate School',
	'公立はこだて未来大学': 'Future University Hakodate',
};

const roleMap: Record<Locale, Record<string, string>> = {
	ja: {},
	en: {
		社員: 'Staff',
		'広報・エンジニア・研究員': 'Communications, engineer, researcher',
		'修士（システム情報科学）': 'M.S. in Systems Information Science',
		'学士（システム情報科学）': 'B.S. in Systems Information Science',
	},
	ko: {
		社員: '직원',
		'広報・エンジニア・研究員': '홍보·엔지니어·연구원',
		'修士（システム情報科学）': '석사(시스템 정보과학)',
		'学士（システム情報科学）': '학사(시스템 정보과학)',
	},
	zh: {
		社員: '职员',
		'広報・エンジニア・研究員': '宣传、工程师、研究员',
		'修士（システム情報科学）': '硕士（系统信息科学）',
		'学士（システム情報科学）': '学士（系统信息科学）',
	},
	fr: {
		社員: 'Salarié',
		'広報・エンジニア・研究員': 'Communication, ingénierie, recherche',
		'修士（システム情報科学）': 'Master en sciences des systèmes et de l’information',
		'学士（システム情報科学）': 'Licence en sciences des systèmes et de l’information',
	},
	ar: {
		社員: 'موظف',
		'広報・エンジニア・研究員': 'تواصل، مهندس، باحث',
		'修士（システム情報科学）': 'ماجستير في علوم النظم والمعلومات',
		'学士（システム情報科学）': 'بكالوريوس في علوم النظم والمعلومات',
	},
};

const noteMap: Record<Locale, Record<string, string>> = {
	ja: {},
	en: {
		メディアデザイン領域: 'Media Design',
		情報デザインコース: 'Information Design',
	},
	ko: {
		メディアデザイン領域: '미디어 디자인',
		情報デザインコース: '정보 디자인',
	},
	zh: {
		メディアデザイン領域: '媒体设计',
		情報デザインコース: '信息设计',
	},
	fr: {
		メディアデザイン領域: 'Design des médias',
		情報デザインコース: 'Design de l’information',
	},
	ar: {
		メディアデザイン領域: 'تصميم الوسائط',
		情報デザインコース: 'تصميم المعلومات',
	},
};

const orgMap: Record<Locale, Record<string, string>> = {
	ja: {},
	en: enOrgs,
	ko: {
		...enOrgs,
		'公立はこだて未来大学大学院': '하코다테 미래대학 대학원',
		'公立はこだて未来大学': '하코다테 미래대학',
	},
	zh: {
		...enOrgs,
		'公立はこだて未来大学大学院': '公立函馆未来大学研究生院',
		'公立はこだて未来大学': '公立函馆未来大学',
	},
	fr: enOrgs,
	ar: enOrgs,
};

export const localizeCareer = (item: CareerItem, locale: Locale): CareerCopy => {
	if (locale === 'ja') {
		return { role: item.role, org: item.org, note: item.note };
	}

	return {
		role: roleMap[locale][item.role] ?? item.role,
		org: orgMap[locale][item.org] ?? item.org,
		note: item.note ? (noteMap[locale][item.note] ?? item.note) : undefined,
	};
};

export const careerLabel = (
	locale: Locale,
	key: 'all' | CareerType,
	labels: Record<'all' | CareerType, string>,
) => labels[key];
