"use client";

import { useState, useCallback } from "react";
import IRPanel from "@/components/IRPanel";
import ChatPanel from "@/components/ChatPanel";

export type IRData = {
  company_name: string;
  content: string;
  source: string;
  error?: string;
};

export type Explanation = {
  businessModel: string;
  financials: string;
  competitive: string;
  hayatoMemo: string;
};

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  saved?: boolean;
};

export default function Home() {
  const [companyName, setCompanyName] = useState("");
  const [tweetUrl, setTweetUrl] = useState("");
  const [irData, setIrData] = useState<IRData | null>(null);
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [tweetLoading, setTweetLoading] = useState(false);
  const [error, setError] = useState("");
  const [explainLoading, setExplainLoading] = useState(false);

  const fetchIR = useCallback(async (name: string) => {
    if (!name.trim()) {
      setError("企業名を入力してください");
      return;
    }
    setLoading(true);
    setError("");
    setIrData(null);
    setExplanation(null);
    setMessages([]);

    try {
      const res = await fetch("/api/fetch-ir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company_name: name.trim() }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "IR情報の取得に失敗しました");
      }

      const data: IRData = await res.json();
      setIrData(data);

      // 自動解説を生成
      await generateExplanation(data);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "エラーが発生しました";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const generateExplanation = async (data: IRData) => {
    setExplainLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content:
                "以下のIR情報を分析して、JSON形式で回答してください。\n\n" +
                "返答は必ず以下のJSONキーのみを含むオブジェクトにしてください：\n" +
                "{\n" +
                '  "businessModel": "ビジネスモデルの核心（収益構造、誰に何をどう売るか）の説明",\n' +
                '  "financials": "財務のポイント（売上・営業利益・粗利率・労働集約度）の説明",\n' +
                '  "competitive": "競合優位性と限界の説明",\n' +
                '  "hayatoMemo": "AIコールセンター視点での学び・応用ポイント"\n' +
                "}\n\n" +
                "IR情報：\n" +
                data.content,
            },
          ],
          irContext: data.content,
          companyName: data.company_name,
          isExplanation: true,
        }),
      });

      if (!res.ok) return;

      const result = await res.json();
      try {
        // JSON部分を抽出
        const jsonMatch = result.content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setExplanation(parsed);
        }
      } catch {
        // JSONパース失敗時はテキストをそのまま表示
        setExplanation({
          businessModel: result.content,
          financials: "",
          competitive: "",
          hayatoMemo: "",
        });
      }
    } catch (e) {
      console.error("Explanation generation error:", e);
    } finally {
      setExplainLoading(false);
    }
  };

  const handleTweetFetch = async () => {
    if (!tweetUrl.trim()) {
      setError("XのURLを入力してください");
      return;
    }
    setTweetLoading(true);
    setError("");

    try {
      const res = await fetch("/api/fetch-ir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tweet_url: tweetUrl.trim() }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "ツイートの取得に失敗しました");
      }

      const data = await res.json();

      if (data.ir_data) {
        setIrData(data.ir_data);
        setCompanyName(data.detected_company || "");
        await generateExplanation(data.ir_data);
      } else if (data.detected_company) {
        setCompanyName(data.detected_company);
        await fetchIR(data.detected_company);
      } else {
        setError(
          data.error ||
            "企業情報が検出できませんでした。企業名を直接入力してください。"
        );
      }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "エラーが発生しました";
      setError(message);
    } finally {
      setTweetLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* ヘッダー */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <h1 style={styles.title}>IR学習システム</h1>
          <p style={styles.subtitle}>
            企業のビジネスモデルをAIで深く理解する
          </p>
        </div>
      </header>

      {/* 検索バー */}
      <div style={styles.searchBar}>
        <div style={styles.searchRow}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>企業名</label>
            <div style={styles.inputWithButton}>
              <input
                style={styles.input}
                type="text"
                placeholder="例：トヨタ自動車、ソフトバンク、リクルート"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchIR(companyName)}
              />
              <button
                style={{
                  ...styles.button,
                  ...(loading ? styles.buttonDisabled : {}),
                }}
                onClick={() => fetchIR(companyName)}
                disabled={loading}
              >
                {loading ? "取得中..." : "IR情報を取得"}
              </button>
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>X（Twitter）投稿URL</label>
            <div style={styles.inputWithButton}>
              <input
                style={styles.input}
                type="url"
                placeholder="https://x.com/..."
                value={tweetUrl}
                onChange={(e) => setTweetUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTweetFetch()}
              />
              <button
                style={{
                  ...styles.button,
                  ...styles.buttonSecondary,
                  ...(tweetLoading ? styles.buttonDisabled : {}),
                }}
                onClick={handleTweetFetch}
                disabled={tweetLoading}
              >
                {tweetLoading ? "解析中..." : "投稿から取得"}
              </button>
            </div>
          </div>
        </div>

        {error && <div style={styles.errorBanner}>{error}</div>}
      </div>

      {/* メインコンテンツ */}
      <div style={styles.main}>
        <div style={styles.leftPanel}>
          <IRPanel
            irData={irData}
            explanation={explanation}
            loading={loading}
            explainLoading={explainLoading}
          />
        </div>
        <div style={styles.rightPanel}>
          <ChatPanel
            irData={irData}
            messages={messages}
            setMessages={setMessages}
            companyName={irData?.company_name || companyName}
          />
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    overflow: "hidden",
    background: "#f0f2f5",
  },
  header: {
    background: "#fff",
    borderBottom: "1px solid #e0e0e0",
    padding: "12px 20px",
    flexShrink: 0,
  },
  headerInner: {
    display: "flex",
    alignItems: "baseline",
    gap: "12px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a1a2e",
    letterSpacing: "-0.3px",
  },
  subtitle: {
    fontSize: "12px",
    color: "#888",
  },
  searchBar: {
    background: "#fff",
    borderBottom: "1px solid #e0e0e0",
    padding: "12px 20px",
    flexShrink: 0,
  },
  searchRow: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    flex: 1,
    minWidth: "280px",
  },
  label: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  inputWithButton: {
    display: "flex",
    gap: "8px",
  },
  input: {
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "13px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  button: {
    padding: "8px 16px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "600",
    whiteSpace: "nowrap",
    transition: "background 0.2s",
  },
  buttonSecondary: {
    background: "#6b7280",
  },
  buttonDisabled: {
    background: "#93c5fd",
    cursor: "not-allowed",
  },
  errorBanner: {
    marginTop: "8px",
    padding: "8px 12px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "6px",
    color: "#dc2626",
    fontSize: "13px",
  },
  main: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
    gap: "1px",
    background: "#e0e0e0",
  },
  leftPanel: {
    width: "40%",
    background: "#fff",
    overflow: "auto",
    flexShrink: 0,
  },
  rightPanel: {
    flex: 1,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
};
