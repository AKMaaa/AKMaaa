import type { APIRoute } from 'astro';
import { getNews } from '../library/microcms';

export const GET: APIRoute = async () => {
	const news = await getNews();
	return new Response(
		JSON.stringify(
			news.map((item) => ({
				id: item.id,
				title: item.title,
				date: item.date,
				category: item.category ?? '',
			})),
		),
		{ headers: { 'content-type': 'application/json; charset=utf-8' } },
	);
};
