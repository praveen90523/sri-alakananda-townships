import { notFound } from "next/navigation";

import JsonLd from "../../../components/JsonLd";
import ArticlePage from "../../../views/ArticlePage";
import { getArticleBySlug, getPublishedArticles } from "../../../data/articles";
import { fullGraphForPath } from "../../../data/seo";
import { routeMetadata } from "../../../lib/metadata";
import type { Article } from "../../../types/article";

/* DRAFT & UNKNOWN SLUG ISOLATION. Only published articles are built,
   and dynamicParams = false makes every other slug — a draft included
   — a real 404. A draft URL can never be served as a public page. */
export const dynamicParams = false;

export const generateStaticParams = () =>
    getPublishedArticles().map((article) => ({ slug: article.slug }));

const publishedArticle = (slug: string): Article | null => {
    const article = getArticleBySlug(slug);
    return article && article.status === "published" ? article : null;
};

const articlePath = (article: Article) => article.canonical || `/property-guide/${article.slug}`;

export const generateMetadata = async ({ params }: PageProps<"/property-guide/[slug]">) => {
    const article = publishedArticle((await params).slug);
    return article ? routeMetadata(articlePath(article)) : {};
};

export default async function ArticleRoute({ params }: PageProps<"/property-guide/[slug]">) {
    const article = publishedArticle((await params).slug);
    if (!article) notFound();

    return (
        <>
            <JsonLd data={fullGraphForPath(articlePath(article))} />
            <ArticlePage article={article} />
        </>
    );
}
