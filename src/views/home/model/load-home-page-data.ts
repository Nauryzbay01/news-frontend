import {
  getCategories,
  sortCategories,
  type CategoryResponse,
} from "@/entities/category";
import {
  filterNewsByCategory,
  getPublishedNewsForLocale,
  type NewsSummaryResponse,
} from "@/entities/news";
import type { AppLocale } from "@/shared/lib/locale";

export type HomePageData = {
  categories: CategoryResponse[];
  categoriesById: Map<string, CategoryResponse>;
  allNews: NewsSummaryResponse[];
  trending: NewsSummaryResponse[];
  recentMain: NewsSummaryResponse | undefined;
  recentAside: NewsSummaryResponse[];
  recentSubgrid: NewsSummaryResponse[];
  sections: { category: CategoryResponse; items: NewsSummaryResponse[] }[];
  alternateLocaleWithNews: AppLocale | null;
};

const ASIDE_COUNT = 5;
const SUBGRID_COUNT = 4;
const SECTION_SIZE = 6;
const TRENDING_COUNT = 5;

export async function loadHomePageData(
  locale: AppLocale,
): Promise<HomePageData> {
  const [categoriesRaw, published] = await Promise.all([
    getCategories(),
    getPublishedNewsForLocale(locale, { page: 0, size: 100 }),
  ]);

  const allNews = published.items;

  if (process.env.NODE_ENV === "development") {
    console.info(
      `[news-frontend] published (${published.requestedLanguage}): ${allNews.length}` +
        (published.alternateLocaleWithNews
          ? `, also on /${published.alternateLocaleWithNews}`
          : ""),
    );
  }

  const categories = sortCategories(categoriesRaw);
  const categoriesById = new Map(categories.map((c) => [c.id, c]));

  const trending = allNews.slice(0, TRENDING_COUNT);
  const recentMain = allNews[0];
  const recentAside = allNews.slice(1, 1 + ASIDE_COUNT);
  const recentSubgrid = allNews.slice(
    1 + ASIDE_COUNT,
    1 + ASIDE_COUNT + SUBGRID_COUNT,
  );

  const thematicCategories =
    categories.filter((c) => c.isImportant).length > 0
      ? categories.filter((c) => c.isImportant)
      : categories;

  const sections = thematicCategories.map((category) => ({
    category,
    items: filterNewsByCategory(allNews, category.id, SECTION_SIZE),
  }));

  return {
    categories,
    categoriesById,
    allNews,
    trending,
    recentMain,
    recentAside,
    recentSubgrid,
    sections,
    alternateLocaleWithNews: published.alternateLocaleWithNews,
  };
}
