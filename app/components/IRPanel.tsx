"use client";

import { IRData, Explanation } from "@/app/page";

type Props = {
  irData: IRData | null;
  explanation: Explanation | null;
  loading: boolean;
  explainLoading: boolean;
};

export default function IRPanel({
  irData,
  explanation,
  loading,
  explainLoading,
}: Props) {
  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingState}>
          <div style={styles.spinner} />
          <p style={styles.loadingText}>IR情報を取得中...</p>
          <p style={styles.loadingSubtext}>
            EDINET APIおよびWebから情報を検索しています
          </p>
        </div>
      </div>
    );
  }

  if (!irData) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📊</div>
          <p style={styles.emptyTitle}>企業名を入力してください</p>
          <p style={styles.emptyDesc}>
            企業名を入力してIR情報を取得すると、
            <br />
            ビジネスモデルの解説が表示されます
          </p>
          <div style={styles.exampleList}>
            <p style={styles.exampleLabel}>例：</p>
            <ul style={styles.exampleItems}>
              <li>トヨタ自動車</li>
              <li>ソフトバンクグループ</li>
              <li>リクルートホールディングス</li>
              <li>エムスリー</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* 企業ヘッダー */}
      <div style={styles.companyHeader}>
        <h2 style={styles.companyName}>{irData.company_name}</h2>
        <span style={styles.sourceBadge}>{irData.source}</span>
        {irData.error && (
          <p style={styles.warningText}>{irData.error}</p>
        )}
      </div>

      {/* 自動解説セクション */}
      {explainLoading ? (
        <div style={styles.explainLoading}>
          <div style={styles.spinnerSmall} />
          <span>AIが分析中...</span>
        </div>
      ) : explanation ? (
        <div style={styles.explanationSection}>
          <ExplainCard
            icon="💡"
            title="ビジネスモデルの核心"
            subtitle="収益構造・誰に何をどう売るか"
            content={explanation.businessModel}
            color="#dbeafe"
            borderColor="#3b82f6"
          />
          <ExplainCard
            icon="📈"
            title="財務のポイント"
            subtitle="売上・営業利益・粗利率・労働集約度"
            content={explanation.financials}
            color="#dcfce7"
            borderColor="#22c55e"
          />
          <ExplainCard
            icon="⚔️"
            title="競合優位性と限界"
            subtitle="勝てる理由・弱点"
            content={explanation.competitive}
            color="#fef9c3"
            borderColor="#eab308"
          />
          <ExplainCard
            icon="🧠"
            title="遥人メモ"
            subtitle="AIコールセンター視点での学び・応用ポイント"
            content={explanation.hayatoMemo}
            color="#fce7f3"
            borderColor="#ec4899"
          />
        </div>
      ) : null}

      {/* 生のIRテキスト（折りたたみ） */}
      <details style={styles.rawSection}>
        <summary style={styles.rawSummary}>取得した生データを見る</summary>
        <pre style={styles.rawContent}>{irData.content}</pre>
      </details>
    </div>
  );
}

function ExplainCard({
  icon,
  title,
  subtitle,
  content,
  color,
  borderColor,
}: {
  icon: string;
  title: string;
  subtitle: string;
  content: string;
  color: string;
  borderColor: string;
}) {
  if (!content) return null;

  return (
    <div
      style={{
        ...cardStyles.card,
        background: color,
        borderLeft: `4px solid ${borderColor}`,
      }}
    >
      <div style={cardStyles.cardHeader}>
        <span style={cardStyles.icon}>{icon}</span>
        <div>
          <p style={cardStyles.title}>{title}</p>
          <p style={cardStyles.subtitle}>{subtitle}</p>
        </div>
      </div>
      <p style={cardStyles.content}>{content}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100%",
    overflow: "auto",
    padding: "0",
  },
  loadingState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: "12px",
    color: "#666",
    padding: "40px",
  },
  spinner: {
    width: "32px",
    height: "32px",
    border: "3px solid #e5e7eb",
    borderTop: "3px solid #2563eb",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  spinnerSmall: {
    width: "16px",
    height: "16px",
    border: "2px solid #e5e7eb",
    borderTop: "2px solid #2563eb",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    flexShrink: 0,
  },
  loadingText: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#374151",
  },
  loadingSubtext: {
    fontSize: "12px",
    color: "#9ca3af",
    textAlign: "center",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    padding: "40px 24px",
    gap: "12px",
    textAlign: "center",
  },
  emptyIcon: {
    fontSize: "48px",
    marginBottom: "8px",
  },
  emptyTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#374151",
  },
  emptyDesc: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.7",
  },
  exampleList: {
    marginTop: "16px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "12px 20px",
    textAlign: "left",
  },
  exampleLabel: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#6b7280",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  exampleItems: {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  companyHeader: {
    padding: "16px 20px",
    borderBottom: "1px solid #f0f0f0",
    background: "#fafafa",
  },
  companyName: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: "6px",
  },
  sourceBadge: {
    display: "inline-block",
    fontSize: "11px",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "2px 8px",
    borderRadius: "999px",
    fontWeight: "500",
  },
  warningText: {
    marginTop: "6px",
    fontSize: "11px",
    color: "#d97706",
    background: "#fffbeb",
    padding: "4px 8px",
    borderRadius: "4px",
    border: "1px solid #fde68a",
  },
  explainLoading: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 20px",
    fontSize: "13px",
    color: "#6b7280",
    borderBottom: "1px solid #f0f0f0",
  },
  explanationSection: {
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  rawSection: {
    borderTop: "1px solid #f0f0f0",
    margin: "0 16px 16px",
  },
  rawSummary: {
    padding: "8px 0",
    fontSize: "12px",
    color: "#9ca3af",
    cursor: "pointer",
    userSelect: "none",
  },
  rawContent: {
    marginTop: "8px",
    padding: "12px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    fontSize: "11px",
    color: "#374151",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    lineHeight: "1.6",
    maxHeight: "300px",
    overflow: "auto",
  },
};

const cardStyles: Record<string, React.CSSProperties> = {
  card: {
    borderRadius: "8px",
    padding: "14px 16px",
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "10px",
  },
  icon: {
    fontSize: "20px",
    flexShrink: 0,
    marginTop: "1px",
  },
  title: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#1f2937",
    lineHeight: "1.4",
  },
  subtitle: {
    fontSize: "11px",
    color: "#6b7280",
    marginTop: "1px",
  },
  content: {
    fontSize: "13px",
    color: "#374151",
    lineHeight: "1.75",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
};
