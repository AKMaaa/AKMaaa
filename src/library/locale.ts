import { isPrefixedLocale, prefixedLocales, type Locale } from './i18n';

export const localeStaticPaths = () =>
	prefixedLocales.map((locale) => ({
		params: { locale },
	}));

export const requirePrefixedLocale = (value: string | undefined): Locale => {
	if (!isPrefixedLocale(value)) {
		throw new Error(`Unknown locale: ${value ?? ''}`);
	}
	return value;
};
