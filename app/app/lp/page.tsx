export default function ToryumonZeroLP() {
  const sessions = [
    {
      number: 1,
      title: "課題発見から仮説検証まで — 最速でユーザーにぶつける",
      speaker: "川崎 裕一 氏",
      role: "エンジェル投資家",
      confirmed: true,
    },
    {
      number: 2,
      title: "売れるプロダクトにする — ビジネスモデルと初期マネタイズ",
      speaker: "黍田 龍平 氏",
      role: "株式会社Respo / 代表取締役社長",
      confirmed: true,
    },
    {
      number: 3,
      title: "事業をスケールさせる — PMFとグロース戦略",
      speaker: "登壇者調整中",
      role: "",
      confirmed: false,
    },
    {
      number: 4,
      title: "スタートアップファイナンスの全体像",
      speaker: "登壇者調整中",
      role: "",
      confirmed: false,
    },
    {
      number: 5,
      title: "ピッチの技術と実践 — TORYUMONピッチ予行",
      speaker: "安藤 氏",
      role: "トラストスミス",
      confirmed: true,
    },
  ];

  const ambassadors = [
    { name: "Kai Brokering 氏", role: "VoiceOS", note: "今季YC採択" },
    { name: "伊藤 和真 氏", role: "株式会社PoliPoli / 代表取締役 CEO" },
    { name: "宇井 吉美 氏", role: "株式会社aba / 代表取締役" },
    { name: "大槻 祐依 氏", role: "株式会社FinT / 代表取締役" },
    { name: "久保田 雅也 氏", role: "Coalis / ジェネラル・パートナー" },
    { name: "原田 明典 氏", role: "Coalis / ジェネラル・パートナー" },
    { name: "両角 将太 氏", role: "株式会社エフベンチャーズ / 代表パートナー" },
    { name: "羅 悠鴻 氏", role: "GRAND株式会社 / 取締役会長" },
  ];

  const pillars = [
    {
      icon: "📈",
      title: "ビジネス検証を週次で前進させる",
      desc: "全5回の講義はワークショップ＋実行タスクをセットで提示し、参加するたびに事業が一歩前に進む"週次前進"の設計。課題発見からユーザーヒアリング、マネタイズ、PMF、ファイナンス、ピッチまで一気通貫でカバー。グループ制メンタリングとSlack Q&Aで意思決定と実行速度を高めます。",
    },
    {
      icon: "⚡",
      title: "Claude Codeで作ることの障壁を下げる",
      desc: "「プロトタイプを作れない」という壁をClaude Codeで突破。ゼロからのセットアップ支援、専用Slackでの実装壁打ち、複数回の勉強会・実装回でMVP完成まで伴走。LP作成・ヒアリング設計・ピッチ資料作成など、ビジネスサイドの活用も支援します。",
    },
  ];

  const values = [
    { label: "実践型カリキュラム", desc: "創業期に必要なスキルを最短距離で習得。プログラム期間中の起業も可能。" },
    { label: "強力なメンター陣", desc: "各分野の第一線で活躍する起業家・投資家から実践的な知見を直接学ぶ。" },
    { label: "バイブコーディング開発支援", desc: "専用Slackやイベントで要件整理→実装→改善まで伴走。MVPを動く形に。" },
    { label: "同世代コミュニティ", desc: "志を同じくするU25若手起業家が集まり、切磋琢磨しながら成長できる環境。" },
    { label: "資金調達のチャンス", desc: "最終ピッチイベントで投資家・経営幹部候補者の前で事業を発表。" },
    { label: "オフィス提供", desc: "渋谷駅5分のTORYUMON OFFICE SHIBUYAを無料で利用可能。" },
  ];

  return (
    <div style={s.page}>
      {/* ===== HERO ===== */}
      <section style={s.hero}>
        <div style={s.heroInner}>
          <div style={s.heroBadge}>第5期 メンバー募集開始 — 2026年4月13日〜</div>
          <h1 style={s.heroTitle}>
            バイブコーディング × 事業検証で
            <br />
            最速MVPを3ヶ月で作り切る
          </h1>
          <p style={s.heroLogo}>TORYUMON ZERO</p>
          <p style={s.heroDesc}>
            Claude CodeやCodexを活用しながら、アイデア段階から
            プロダクト作り・資金調達まで若手起業家の挑戦を一貫してサポートする
            <strong>U25対象の実践型インキュベーションプログラム</strong>。
          </p>
          <div style={s.heroStats}>
            <div style={s.statItem}>
              <span style={s.statNum}>100+</span>
              <span style={s.statLabel}>累計参加起業家</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.statItem}>
              <span style={s.statNum}>20億円+</span>
              <span style={s.statLabel}>累計資金調達額</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.statItem}>
              <span style={s.statNum}>5回</span>
              <span style={s.statLabel}>実践セッション</span>
            </div>
          </div>
          <a href="#apply" style={s.heroCta}>
            今すぐ応募する →
          </a>
        </div>
      </section>

      {/* ===== 特別イベント告知 ===== */}
      <section style={s.eventBanner}>
        <div style={s.container}>
          <div style={s.eventCard}>
            <div style={s.eventBadge}>4月15日（水）開催</div>
            <h3 style={s.eventTitle}>
              マネタイズのプロが教える非エンジニア起業家向け
              <br />
              Claude Code活用術
            </h3>
            <p style={s.eventSpeaker}>
              川崎 裕一 氏（エンジェル投資家）— ミクシィ・はてな・スマートニュース役員歴任
            </p>
          </div>
        </div>
      </section>

      {/* ===== 2本柱 ===== */}
      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>プログラムの2本柱</h2>
          <div style={s.pillarsGrid}>
            {pillars.map((p) => (
              <div key={p.title} style={s.pillarCard}>
                <span style={s.pillarIcon}>{p.icon}</span>
                <h3 style={s.pillarTitle}>{p.title}</h3>
                <p style={s.pillarDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 独自の価値提供 ===== */}
      <section style={{ ...s.section, background: "#f8f9fa" }}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>独自の価値提供</h2>
          <div style={s.valuesGrid}>
            {values.map((v) => (
              <div key={v.label} style={s.valueCard}>
                <span style={s.checkIcon}>✓</span>
                <div>
                  <p style={s.valueLabel}>{v.label}</p>
                  <p style={s.valueDesc}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 募集要項 ===== */}
      <section id="apply" style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>募集概要</h2>
          <div style={s.scheduleTable}>
            <div style={s.tableRow}>
              <span style={s.tableLabel}>募集開始日</span>
              <span style={s.tableValue}>2026年4月13日</span>
            </div>
            <div style={s.tableRow}>
              <span style={s.tableLabel}>応募締切</span>
              <span style={s.tableValue}>2026年4月30日（予定）</span>
            </div>
            <div style={s.tableRow}>
              <span style={s.tableLabel}>プログラム期間</span>
              <span style={s.tableValue}>
                2026年5月上旬〜6月下旬（全5回＋メンタリングDAY＋最終ピッチイベント）
              </span>
            </div>
            <div style={s.tableRow}>
              <span style={s.tableLabel}>開催形式</span>
              <span style={s.tableValue}>
                原則オンライン（メンタリングDAY・TORYUMONはオフライン）
              </span>
            </div>
            <div style={{ ...s.tableRow, borderBottom: "none" }}>
              <span style={s.tableLabel}>募集対象</span>
              <span style={s.tableValue}>
                25歳以下の学生起業家・創業1年以内の若手起業家・起業意欲のある25歳以下の学生・社会人
              </span>
            </div>
          </div>
          <p style={s.note}>※スケジュールは変更となる場合があります</p>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <a href="#" style={s.ctaButton}>
              応募フォームはこちら →
            </a>
          </div>
        </div>
      </section>

      {/* ===== セッション ===== */}
      <section style={{ ...s.section, background: "#f8f9fa" }}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>全5回のクローズドセミナー</h2>
          <p style={s.sectionDesc}>
            約2ヶ月間で5回の実践セッションを開催。各回は業界トップランナーによる講義とワークショップ形式で実施されます。
          </p>
          <div style={s.sessionsGrid}>
            {sessions.map((session) => (
              <div key={session.number} style={s.sessionCard}>
                <div style={s.sessionHeader}>
                  <span style={s.sessionNumber}>第{session.number}回</span>
                  {!session.confirmed && (
                    <span style={s.tbaTag}>登壇者調整中</span>
                  )}
                </div>
                <h3 style={s.sessionTitle}>{session.title}</h3>
                {session.confirmed && (
                  <div style={s.speakerInfo}>
                    <div style={s.speakerAvatar}>
                      {session.speaker.charAt(0)}
                    </div>
                    <div>
                      <p style={s.speakerName}>{session.speaker}</p>
                      <p style={s.speakerRole}>{session.role}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {/* Final */}
            <div style={{ ...s.sessionCard, ...s.pitchCard }}>
              <div style={s.sessionHeader}>
                <span style={{ ...s.sessionNumber, background: "#f97316" }}>
                  FINAL
                </span>
              </div>
              <h3 style={s.sessionTitle}>
                TORYUMONピッチコンテスト & CxOマッチング
              </h3>
              <p style={s.sessionDesc}>
                投資家や経営幹部候補者の前で事業プランを発表。CxO候補者とのネットワーキング・1on1マッチングも実施され、共同創業者や経営幹部との出会いの場となります。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== メンター ===== */}
      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>AMBASSADOR</h2>
          <p style={s.sectionDesc}>
            経験豊富なアンバサダーにSlackやメンタリングDAYにて随時質問できる環境を提供します。
          </p>
          <div style={s.ambassadorsGrid}>
            {ambassadors.map((a) => (
              <div key={a.name} style={s.ambassadorCard}>
                <div style={s.ambassadorAvatar}>{a.name.charAt(0)}</div>
                <div>
                  <p style={s.ambassadorName}>
                    {a.name}
                    {a.note && (
                      <span style={s.ambassadorNote}> {a.note}</span>
                    )}
                  </p>
                  <p style={s.ambassadorRole}>{a.role}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={s.note} style={{ textAlign: "center", marginTop: "16px" }}>
            ※五十音順
          </p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={s.ctaSection}>
        <div style={s.container}>
          <h2 style={s.ctaTitle}>応募締切：2026年4月30日（予定）</h2>
          <p style={s.ctaDesc}>
            スタートアップはオワコンではない、今こそ起業の好機。
            <br />
            バイブコーディングで最速MVPを作り、世界を変えよう。
          </p>
          <a href="#apply" style={s.ctaButtonLarge}>
            今すぐ応募する →
          </a>
        </div>
      </section>

      {/* ===== INQUIRY ===== */}
      <section style={{ ...s.section, background: "#fff" }}>
        <div style={{ ...s.container, maxWidth: "640px" }}>
          <h2 style={s.sectionTitle}>INQUIRY</h2>
          <div style={s.inquiryBox}>
            <p style={s.inquiryCompany}>株式会社エフベンチャーズ</p>
            <p style={s.inquiryPerson}>
              F Ventures アソシエイト 伊藤 颯吾
            </p>
            <p style={s.inquiryEmail}>
              <a href="mailto:sogo.ito@f-ventures.vc" style={s.emailLink}>
                sogo.ito@f-ventures.vc
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section style={{ ...s.section, background: "#f8f9fa" }}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>ABOUT</h2>
          <div style={s.aboutGrid}>
            <div style={s.aboutCard}>
              <h3 style={s.aboutCardTitle}>過去の開催実績と成果</h3>
              <p style={s.aboutCardDesc}>
                2020年のプログラム開始以来、累計で約100名の若手起業家が参加。参加メンバーによる累計資金調達額は20億円を超え、多くのスタートアップがF Venturesからの出資を受けています。
              </p>
            </div>
            <div style={s.aboutCard}>
              <h3 style={s.aboutCardTitle}>運営会社：株式会社エフベンチャーズ</h3>
              <p style={s.aboutCardDesc}>
                福岡発のVC（ベンチャーキャピタル）。代表パートナー：両角 将太。プレシード期スタートアップに投資を行い、"デジタルネイティブ"世代と同じ目線で伴走し、世界を変えるスタートアップを輩出することを目指す。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={s.footer}>
        <p style={s.footerText}>
          © 2026 TORYUMON ZERO / 株式会社エフベンチャーズ
        </p>
      </footer>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif",
    color: "#1a1a1a",
    lineHeight: 1.7,
  },

  // HERO
  hero: {
    background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 60%, #0f172a 100%)",
    color: "#fff",
    padding: "80px 24px 100px",
    textAlign: "center",
  },
  heroInner: { maxWidth: "800px", margin: "0 auto" },
  heroBadge: {
    display: "inline-block",
    background: "rgba(249,115,22,0.2)",
    color: "#f97316",
    border: "1px solid #f97316",
    borderRadius: "20px",
    padding: "4px 16px",
    fontSize: "13px",
    fontWeight: 600,
    letterSpacing: "0.05em",
    marginBottom: "24px",
  },
  heroTitle: {
    fontSize: "clamp(26px, 4.5vw, 44px)",
    fontWeight: 800,
    lineHeight: 1.3,
    marginBottom: "16px",
    letterSpacing: "-0.02em",
  },
  heroLogo: {
    fontSize: "clamp(18px, 2.5vw, 26px)",
    fontWeight: 700,
    color: "#f97316",
    letterSpacing: "0.1em",
    marginBottom: "24px",
  },
  heroDesc: {
    fontSize: "16px",
    color: "#cbd5e1",
    maxWidth: "600px",
    margin: "0 auto 40px",
    lineHeight: 1.8,
  },
  heroStats: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "32px",
    marginBottom: "48px",
    flexWrap: "wrap",
  },
  statItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" },
  statNum: { fontSize: "32px", fontWeight: 800, color: "#f97316", letterSpacing: "-0.02em" },
  statLabel: { fontSize: "12px", color: "#94a3b8", letterSpacing: "0.05em" },
  statDivider: { width: "1px", height: "48px", background: "rgba(255,255,255,0.2)" },
  heroCta: {
    display: "inline-block",
    background: "#f97316",
    color: "#fff",
    padding: "16px 40px",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: 700,
    textDecoration: "none",
    letterSpacing: "0.03em",
  },

  // EVENT BANNER
  eventBanner: {
    background: "#fffbeb",
    borderBottom: "1px solid #fde68a",
    padding: "32px 24px",
  },
  eventCard: { maxWidth: "960px", margin: "0 auto", textAlign: "center" },
  eventBadge: {
    display: "inline-block",
    background: "#f97316",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    padding: "3px 12px",
    borderRadius: "4px",
    marginBottom: "12px",
    letterSpacing: "0.05em",
  },
  eventTitle: {
    fontSize: "clamp(16px, 2.5vw, 22px)",
    fontWeight: 700,
    color: "#92400e",
    marginBottom: "8px",
    lineHeight: 1.4,
  },
  eventSpeaker: { fontSize: "14px", color: "#78350f", margin: 0 },

  // SECTIONS
  section: { padding: "80px 24px", background: "#fff" },
  container: { maxWidth: "960px", margin: "0 auto" },
  sectionTitle: {
    fontSize: "clamp(22px, 3vw, 32px)",
    fontWeight: 800,
    marginBottom: "16px",
    letterSpacing: "-0.02em",
    textAlign: "center",
  },
  sectionDesc: {
    fontSize: "15px",
    color: "#64748b",
    textAlign: "center",
    maxWidth: "700px",
    margin: "0 auto 48px",
    lineHeight: 1.8,
  },

  // PILLARS
  pillarsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "24px",
    marginTop: "48px",
  },
  pillarCard: {
    background: "#f8f9fa",
    borderRadius: "12px",
    padding: "32px 28px",
    border: "1px solid #e2e8f0",
  },
  pillarIcon: { fontSize: "40px", display: "block", marginBottom: "16px" },
  pillarTitle: { fontSize: "18px", fontWeight: 700, marginBottom: "12px", color: "#0f172a" },
  pillarDesc: { fontSize: "14px", color: "#64748b", lineHeight: 1.8, margin: 0 },

  // VALUES
  valuesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "48px",
  },
  valueCard: {
    display: "flex",
    gap: "12px",
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    border: "1px solid #e2e8f0",
  },
  checkIcon: { color: "#f97316", fontWeight: 800, flexShrink: 0, fontSize: "18px" },
  valueLabel: { fontSize: "15px", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" },
  valueDesc: { fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6 },

  // TABLE
  scheduleTable: {
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "16px",
    marginTop: "40px",
  },
  tableRow: { display: "flex", borderBottom: "1px solid #e2e8f0" },
  tableLabel: {
    width: "160px",
    flexShrink: 0,
    background: "#f8f9fa",
    padding: "14px 16px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
    borderRight: "1px solid #e2e8f0",
  },
  tableValue: { padding: "14px 16px", fontSize: "14px", color: "#1a1a1a", flex: 1 },
  note: { fontSize: "12px", color: "#94a3b8", marginTop: "8px" },
  ctaButton: {
    display: "inline-block",
    background: "#0f172a",
    color: "#fff",
    padding: "14px 32px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 700,
    textDecoration: "none",
  },

  // SESSIONS
  sessionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },
  sessionCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  pitchCard: { borderColor: "#f97316", background: "#fff7ed" },
  sessionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" },
  sessionNumber: {
    background: "#0f172a",
    color: "#fff",
    fontSize: "11px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "4px",
    letterSpacing: "0.05em",
  },
  tbaTag: {
    fontSize: "11px",
    color: "#94a3b8",
    border: "1px solid #e2e8f0",
    borderRadius: "4px",
    padding: "2px 8px",
  },
  sessionTitle: { fontSize: "15px", fontWeight: 700, color: "#0f172a", lineHeight: 1.4, margin: 0 },
  speakerInfo: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    background: "#f8f9fa",
    borderRadius: "8px",
    padding: "10px 12px",
  },
  speakerAvatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #f97316, #0f172a)",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  speakerName: { fontSize: "14px", fontWeight: 700, color: "#0f172a", margin: 0 },
  speakerRole: { fontSize: "12px", color: "#64748b", margin: 0, lineHeight: 1.4 },
  sessionDesc: { fontSize: "13px", color: "#64748b", lineHeight: 1.7, margin: 0 },

  // AMBASSADORS
  ambassadorsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "16px",
    marginTop: "40px",
  },
  ambassadorCard: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    background: "#f8f9fa",
    borderRadius: "10px",
    padding: "16px",
    border: "1px solid #e2e8f0",
  },
  ambassadorAvatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1e3a5f, #f97316)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  ambassadorName: { fontSize: "14px", fontWeight: 700, color: "#0f172a", margin: "0 0 2px" },
  ambassadorNote: {
    fontSize: "11px",
    background: "#f97316",
    color: "#fff",
    borderRadius: "3px",
    padding: "1px 6px",
    fontWeight: 600,
  },
  ambassadorRole: { fontSize: "12px", color: "#64748b", margin: 0, lineHeight: 1.4 },

  // CTA SECTION
  ctaSection: {
    background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
    padding: "80px 24px",
    textAlign: "center",
  },
  ctaTitle: {
    fontSize: "clamp(20px, 3vw, 34px)",
    fontWeight: 800,
    color: "#fff",
    marginBottom: "16px",
    letterSpacing: "-0.02em",
  },
  ctaDesc: { fontSize: "16px", color: "#94a3b8", marginBottom: "40px", lineHeight: 1.8 },
  ctaButtonLarge: {
    display: "inline-block",
    background: "#f97316",
    color: "#fff",
    padding: "18px 48px",
    borderRadius: "8px",
    fontSize: "17px",
    fontWeight: 700,
    textDecoration: "none",
    letterSpacing: "0.03em",
  },

  // INQUIRY
  inquiryBox: {
    background: "#f8f9fa",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "32px",
    textAlign: "center",
    marginTop: "40px",
  },
  inquiryCompany: { fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "8px" },
  inquiryPerson: { fontSize: "15px", color: "#374151", marginBottom: "12px" },
  inquiryEmail: { fontSize: "15px", margin: 0 },
  emailLink: { color: "#f97316", textDecoration: "none", fontWeight: 600 },

  // ABOUT
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    marginTop: "48px",
  },
  aboutCard: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "28px" },
  aboutCardTitle: { fontSize: "16px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" },
  aboutCardDesc: { fontSize: "14px", color: "#64748b", lineHeight: 1.8, margin: 0 },

  // FOOTER
  footer: { background: "#0f172a", padding: "24px", textAlign: "center" },
  footerText: { fontSize: "13px", color: "#475569", margin: 0 },
};
