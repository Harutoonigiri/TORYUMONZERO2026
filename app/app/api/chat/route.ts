import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

// APIキーはサーバーサイドのみ - ブラウザには絶対に露出しない
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, irContext, companyName, isExplanation } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "メッセージが不正です" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error:
            "ANTHROPIC_API_KEYが設定されていません。.envファイルを確認してください。",
        },
        { status: 500 }
      );
    }

    const today = new Date().toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const systemPrompt = isExplanation
      ? `あなたは企業分析の専門家です。IR情報を分析し、起業家・投資家目線で簡潔に解説します。
専門用語は避け、中学生でも理解できる平易な日本語で説明してください。
必ずJSONフォーマットで回答してください。`
      : `あなたは企業のビジネスモデル分析の専門家です。
現在の日付: ${today}
分析対象企業: ${companyName || "不明"}

以下のIR情報を参考に、ユーザーの質問に答えてください：

--- IR情報 ---
${irContext || "IR情報は取得されていません。一般的な知識で回答してください。"}
--- IR情報 終わり ---

回答のガイドライン：
- 専門用語は避け、平易な日本語で説明する
- 具体的な数値があれば積極的に引用する
- 起業家・事業開発の視点で解説する
- AIコールセンター・労働集約型ビジネスの観点も意識する
- 回答は300〜500文字程度でコンパクトに
- 不明な点は「IR情報から確認できませんが、一般的に〜」と前置きする`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.slice(-10), // 直近10メッセージのみ送信（コスト節約）
    });

    const content =
      response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({ content });
  } catch (error: unknown) {
    console.error("Chat API error:", error);

    if (error instanceof Anthropic.APIError) {
      if (error.status === 401) {
        return NextResponse.json(
          { error: "APIキーが無効です。ANTHROPIC_API_KEYを確認してください。" },
          { status: 401 }
        );
      }
      if (error.status === 429) {
        return NextResponse.json(
          { error: "APIのレート制限に達しました。しばらくしてから再試行してください。" },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: "AIとの通信中にエラーが発生しました。しばらくしてから再試行してください。" },
      { status: 500 }
    );
  }
}
