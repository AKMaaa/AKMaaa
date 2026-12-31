import { dateLocale, type Locale } from './i18n';

export const formatDate = (value: string, locale: Locale = 'ja') => {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return value;
	}

	return new Intl.DateTimeFormat(dateLocale[locale], {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(date);
};
