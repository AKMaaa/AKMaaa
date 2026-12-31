import type { APIRoute } from 'astro';
import { works } from '../data/works';
import { hobbies } from '../data/hobbies';
import { localizeResearch } from '../data/research-i18n';
import { locales, localePath, navLabels, t } from '../library/i18n';
import { getNews, getResearch } from '../library/microcms';

export const GET: APIRoute = async () => {
	const [news, research] = await Promise.all([getNews(), getResearch()]);
	const records = [];

	for (const locale of locales) {
		const copy = t(locale);
		const labels = navLabels[locale];
		const pages = [
			['/', 'Maeda Akira', copy.siteDescription],
			['/news/', labels.news, copy.newsDescription],
			['/research/', labels.research, `${copy.researchLead} ${copy.researchDescription}`],
			['/works/', labels.works, copy.worksLead],
			['/photographs/', labels.photographs, copy.photographsDescription],
			['/hobbies/', labels.hobbies, hobbies.map((item) => `${item.title} ${item.summary}`).join(' ')],
			['/profile/', labels.profile, copy.profileLead],
			['/contact/', labels.contact, copy.contactDescription],
			['/search/', labels.search, copy.searchDescription],
		] as const;

		for (const [path, title, text] of pages) {
			records.push({
				locale,
				title,
				path: localePath(locale, path),
				url: localePath(locale, path),
				text: `${title} ${text}`.toLowerCase(),
			});
		}

		for (const item of news) {
			records.push({
				locale,
				title: item.title,
				path: localePath(locale, `/news/${item.id}/`),
				url: localePath(locale, `/news/${item.id}/`),
				text: `${item.title} ${item.category ?? ''} ${item.body ?? ''}`.toLowerCase(),
			});
		}

		for (const item of research) {
			const localized = localizeResearch(item, locale);
			records.push({
				locale,
				title: localized.title,
				path: localePath(locale, `/research/${item.id}/`),
				url: localePath(locale, `/research/${item.id}/`),
				text: `${localized.title} ${item.title} ${localized.author ?? ''} ${localized.summary ?? ''} ${localized.venue ?? ''}`.toLowerCase(),
			});
		}

		for (const item of works) {
			records.push({
				locale,
				title: item.title,
				path: localePath(locale, `/works/${item.id}/`),
				url: localePath(locale, `/works/${item.id}/`),
				text: `${item.title} ${item.kind[locale]} ${item.summary[locale]} ${item.detail[locale]}`.toLowerCase(),
			});
		}
	}

	return new Response(JSON.stringify(records), {
		headers: { 'content-type': 'application/json; charset=utf-8' },
	});
};
