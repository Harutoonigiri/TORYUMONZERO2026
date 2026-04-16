import { NextRequest, NextResponse } from "next/server";

const FASTAPI_URL = process.env.FASTAPI_URL || "http://localhost:8000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Xポスト URL の場合
    if (body.tweet_url) {
      const res = await fetch(`${FASTAPI_URL}/fetch-tweet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: body.tweet_url }),
        signal: AbortSignal.timeout(30000),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return NextResponse.json(
          { error: errData.detail || "ツイートの取得に失敗しました" },
          { status: res.status }
        );
      }

      const data = await res.json();
      return NextResponse.json(data);
    }

    // 企業名の場合
    if (!body.company_name || typeof body.company_name !== "string") {
      return NextResponse.json(
        { error: "企業名を入力してください" },
        { status: 400 }
      );
    }

    const res = await fetch(`${FASTAPI_URL}/fetch-ir`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company_name: body.company_name }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));

      // FastAPIが起動していない場合のフォールバック
      if (res.status === 503 || !res.ok) {
        return NextResponse.json(
          { error: errData.detail || "IR取得サーバーへの接続に失敗しました。FastAPIサーバーが起動しているか確認してください（cd api && uvicorn main:app --reload --port 8000）" },
          { status: 503 }
        );
      }

      return NextResponse.json(
        { error: errData.detail || "IR情報の取得に失敗しました" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error("Fetch IR proxy error:", error);

    // FastAPIサーバーが起動していない場合
    if (
      error instanceof TypeError &&
      error.message.includes("fetch failed")
    ) {
      return NextResponse.json(
        {
          error:
            "IRデータ取得サーバー（FastAPI）に接続できません。\n以下のコマンドでサーバーを起動してください：\ncd api && uvicorn main:app --reload --port 8000",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: "IR情報の取得中にエラーが発生しました" },
      { status: 500 }
    );
  }
}
