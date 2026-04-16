"use client";

import { useState, useRef, useEffect, Dispatch, SetStateAction } from "react";
import { IRData, Message } from "@/app/page";

type Props = {
  irData: IRData | null;
  messages: Message[];
  setMessages: Dispatch<SetStateAction<Message[]>>;
  companyName: string;
};

const SUGGESTED_QUESTIONS = [
  "粗利構造は？",
  "なぜこのモデルで勝てる？",
  "労働集約型の限界は？",
  "AIに代替されたら？",
  "今後の成長ドライバーは？",
  "リスク要因は何か？",
];

export default function ChatPanel({
  irData,
  messages,
  setMessages,
  companyName,
}: Props) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<Record<string, string>>({});
  const [userMemo, setUserMemo] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          irContext: irData?.content || "",
          companyName: companyName,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "AIの応答に失敗しました");
      }

      const data = await res.json();
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e: unknown) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "エラーが発生しました：" +
          (e instanceof Error ? e.message : "不明なエラー") +
          "\n\nしばらくしてから再度お試しください。",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const saveToNotion = async (messageId: string, content: string) => {
    setSavingId(messageId);
    try {
      const res = await fetch("/api/save-notion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: companyName || "不明な企業",
          chatSummary: content,
          userMemo: userMemo,
          date: new Date().toISOString().split("T")[0],
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Notionへの保存に失敗しました");
      }

      setSaveStatus((prev) => ({ ...prev, [messageId]: "保存しました！" }));
      setTimeout(() => {
        setSaveStatus((prev) => {
          const next = { ...prev };
          delete next[messageId];
          return next;
        });
      }, 3000);
    } catch (e: unknown) {
      setSaveStatus((prev) => ({
        ...prev,
        [messageId]: "保存エラー：" + (e instanceof Error ? e.message : "不明"),
      }));
    } finally {
      setSavingId(null);
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div style={styles.container}>
      {/* パネルヘッダー */}
      <div style={styles.panelHeader}>
        <div style={styles.panelTitle}>
          AIチャット
          {companyName && (
            <span style={styles.companyBadge}>{companyName}</span>
          )}
        </div>
        {!isEmpty && (
          <button
            style={styles.clearButton}
            onClick={() => setMessages([])}
          >
            クリア
          </button>
        )}
      </div>

      {/* メッセージエリア */}
      <div style={styles.messagesArea}>
        {isEmpty ? (
          <div style={styles.emptyChat}>
            <div style={styles.emptyChatIcon}>💬</div>
            <p style={styles.emptyChatTitle}>
              {irData
                ? `${irData.company_name}について質問してみよう`
                : "企業のIR情報を取得してからチャットを開始します"}
            </p>
            {irData && (
              <p style={styles.emptyChatDesc}>
                下の提案質問ボタンをクリックするか、自由に質問してください
              </p>
            )}
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                ...styles.messageWrapper,
                justifyContent:
                  msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.messageBubble,
                  ...(msg.role === "user"
                    ? styles.userBubble
                    : styles.assistantBubble),
                }}
              >
                <p style={styles.messageContent}>{msg.content}</p>

                {/* AI回答の保存ボタン */}
                {msg.role === "assistant" && (
                  <div style={styles.saveArea}>
                    <input
                      style={styles.memoInput}
                      type="text"
                      placeholder="メモを追加（任意）"
                      value={userMemo}
                      onChange={(e) => setUserMemo(e.target.value)}
                    />
                    <button
                      style={{
                        ...styles.saveButton,
                        ...(savingId === msg.id ? styles.saveButtonLoading : {}),
                      }}
                      onClick={() => saveToNotion(msg.id, msg.content)}
                      disabled={savingId === msg.id}
                    >
                      {savingId === msg.id ? "保存中..." : "保存する"}
                    </button>
                    {saveStatus[msg.id] && (
                      <span
                        style={{
                          ...styles.saveStatusText,
                          color: saveStatus[msg.id].includes("エラー")
                            ? "#dc2626"
                            : "#16a34a",
                        }}
                      >
                        {saveStatus[msg.id]}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div style={{ ...styles.messageWrapper, justifyContent: "flex-start" }}>
            <div style={{ ...styles.messageBubble, ...styles.assistantBubble }}>
              <div style={styles.typingIndicator}>
                <span style={styles.dot} />
                <span style={{ ...styles.dot, animationDelay: "0.2s" }} />
                <span style={{ ...styles.dot, animationDelay: "0.4s" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* 提案質問 */}
      {irData && (
        <div style={styles.suggestedSection}>
          <div style={styles.suggestedScroll}>
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                style={{
                  ...styles.suggestedBtn,
                  ...(loading ? styles.suggestedBtnDisabled : {}),
                }}
                onClick={() => sendMessage(q)}
                disabled={loading}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 入力エリア */}
      <div style={styles.inputArea}>
        <textarea
          ref={textareaRef}
          style={styles.textarea}
          placeholder={
            irData
              ? "質問を入力（Enter送信 / Shift+Enterで改行）"
              : "IR情報を取得してください"
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!irData || loading}
          rows={2}
        />
        <button
          style={{
            ...styles.sendButton,
            ...(!input.trim() || !irData || loading
              ? styles.sendButtonDisabled
              : {}),
          }}
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || !irData || loading}
        >
          送信
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    overflow: "hidden",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    borderBottom: "1px solid #f0f0f0",
    background: "#fafafa",
    flexShrink: 0,
  },
  panelTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  companyBadge: {
    fontSize: "11px",
    background: "#ede9fe",
    color: "#7c3aed",
    padding: "2px 8px",
    borderRadius: "999px",
    fontWeight: "500",
  },
  clearButton: {
    padding: "4px 10px",
    background: "transparent",
    border: "1px solid #e5e7eb",
    borderRadius: "4px",
    fontSize: "11px",
    color: "#6b7280",
    cursor: "pointer",
  },
  messagesArea: {
    flex: 1,
    overflow: "auto",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  emptyChat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: "10px",
    textAlign: "center",
    padding: "20px",
  },
  emptyChatIcon: {
    fontSize: "40px",
    marginBottom: "4px",
  },
  emptyChatTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#374151",
  },
  emptyChatDesc: {
    fontSize: "12px",
    color: "#9ca3af",
  },
  messageWrapper: {
    display: "flex",
    gap: "8px",
  },
  messageBubble: {
    maxWidth: "85%",
    padding: "12px 14px",
    borderRadius: "12px",
    fontSize: "13px",
    lineHeight: "1.7",
  },
  userBubble: {
    background: "#2563eb",
    color: "#fff",
    borderBottomRightRadius: "4px",
  },
  assistantBubble: {
    background: "#f3f4f6",
    color: "#1f2937",
    borderBottomLeftRadius: "4px",
    maxWidth: "95%",
  },
  messageContent: {
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  saveArea: {
    marginTop: "10px",
    paddingTop: "10px",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flexWrap: "wrap",
  },
  memoInput: {
    flex: 1,
    minWidth: "120px",
    padding: "4px 8px",
    border: "1px solid #d1d5db",
    borderRadius: "4px",
    fontSize: "11px",
    background: "#fff",
    color: "#374151",
  },
  saveButton: {
    padding: "4px 12px",
    background: "#7c3aed",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "11px",
    fontWeight: "600",
    whiteSpace: "nowrap",
    cursor: "pointer",
  },
  saveButtonLoading: {
    background: "#a78bfa",
    cursor: "not-allowed",
  },
  saveStatusText: {
    fontSize: "11px",
    fontWeight: "500",
  },
  typingIndicator: {
    display: "flex",
    gap: "4px",
    alignItems: "center",
    padding: "2px 4px",
  },
  dot: {
    width: "7px",
    height: "7px",
    background: "#9ca3af",
    borderRadius: "50%",
    animation: "bounce 1s infinite",
  },
  suggestedSection: {
    borderTop: "1px solid #f0f0f0",
    padding: "8px 12px",
    flexShrink: 0,
    background: "#fafafa",
  },
  suggestedScroll: {
    display: "flex",
    gap: "6px",
    overflowX: "auto",
    paddingBottom: "2px",
  },
  suggestedBtn: {
    padding: "5px 12px",
    background: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: "999px",
    fontSize: "12px",
    color: "#374151",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transition: "all 0.15s",
    flexShrink: 0,
  },
  suggestedBtnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  inputArea: {
    borderTop: "1px solid #e5e7eb",
    padding: "12px",
    display: "flex",
    gap: "8px",
    alignItems: "flex-end",
    background: "#fff",
    flexShrink: 0,
  },
  textarea: {
    flex: 1,
    padding: "10px 12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "13px",
    resize: "none",
    outline: "none",
    lineHeight: "1.5",
    background: "#fff",
    color: "#1f2937",
  },
  sendButton: {
    padding: "10px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    flexShrink: 0,
    alignSelf: "flex-end",
  },
  sendButtonDisabled: {
    background: "#93c5fd",
    cursor: "not-allowed",
  },
};
