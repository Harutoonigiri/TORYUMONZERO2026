import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";

// Notion APIキーはサーバーサイドのみ - ブラウザには絶対に露出しない
function getNotionClient() {
  const apiKey = process.env.NOTION_API_KEY;
  if (!apiKey) {
    throw new Error(
      "NOTION_API_KEYが設定されていません。.envファイルを確認してください。"
    );
  }
  return new Client({ auth: apiKey });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { companyName, chatSummary, userMemo, date } = body;

    if (!companyName || !chatSummary) {
      return NextResponse.json(
        { error: "企業名とチャット内容が必要です" },
        { status: 400 }
      );
    }

    const databaseId = process.env.NOTION_DATABASE_ID;
    if (!databaseId) {
      return NextResponse.json(
        {
          error:
            "NOTION_DATABASE_IDが設定されていません。.envファイルを確認してください。",
        },
        { status: 500 }
      );
    }

    const notion = getNotionClient();

    // チャット要約を2000文字以内に制限（Notion API制限）
    const truncatedSummary =
      chatSummary.length > 2000
        ? chatSummary.substring(0, 1997) + "..."
        : chatSummary;

    const truncatedMemo =
      (userMemo || "").length > 2000
        ? (userMemo || "").substring(0, 1997) + "..."
        : userMemo || "";

    // 既存ページを検索（同じ企業名があれば更新）
    const existing = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: "企業名",
        title: {
          equals: companyName,
        },
      },
      page_size: 1,
    });

    const pageData = {
      parent: { database_id: databaseId },
      properties: {
        企業名: {
          title: [{ text: { content: companyName } }],
        },
        日付: {
          date: { start: date || new Date().toISOString().split("T")[0] },
        },
        チャット要約: {
          rich_text: [{ text: { content: truncatedSummary } }],
        },
        メモ: {
          rich_text: [{ text: { content: truncatedMemo } }],
        },
      },
    };

    let pageId: string;

    if (existing.results.length > 0) {
      // 既存ページを更新
      const existingPage = existing.results[0];
      await notion.pages.update({
        page_id: existingPage.id,
        properties: pageData.properties,
      });
      pageId = existingPage.id;
    } else {
      // 新しいページを作成
      const newPage = await notion.pages.create(pageData);
      pageId = newPage.id;
    }

    return NextResponse.json({
      success: true,
      pageId,
      message: "Notionに保存しました",
    });
  } catch (error: unknown) {
    console.error("Notion save error:", error);

    const message =
      error instanceof Error ? error.message : "不明なエラーが発生しました";

    // Notion API固有のエラー処理
    if (message.includes("Could not find database")) {
      return NextResponse.json(
        {
          error:
            "Notionデータベースが見つかりません。NOTION_DATABASE_IDを確認し、インテグレーションがデータベースに接続されているか確認してください。",
        },
        { status: 404 }
      );
    }

    if (message.includes("Unauthorized") || message.includes("401")) {
      return NextResponse.json(
        {
          error:
            "Notion APIキーが無効です。NOTION_API_KEYを確認してください。",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
