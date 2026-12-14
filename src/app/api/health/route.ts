import { NextResponse } from "next/server";

import { getCategories } from "@/entities/category";
import { getPublishedNews } from "@/entities/news";
import { env } from "@/shared/config/env";
import { toAcceptLanguage } from "@/shared/lib/api-language";

/** Проверка связи фронта с news-service (видно в Network: /api/health) */
export async function GET() {
  try {
    const [news, categories] = await Promise.all([
      getPublishedNews({ size: 100, acceptLanguage: toAcceptLanguage("kk") }),
      getCategories(),
    ]);

    return NextResponse.json({
      ok: true,
      apiUrl: env.apiUrl,
      publishedCount: news.length,
      categoriesCount: categories.length,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      {
        ok: false,
        apiUrl: env.apiUrl,
        error: message,
      },
      { status: 502 },
    );
  }
}
