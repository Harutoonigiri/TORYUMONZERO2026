"""
IR学習システム - FastAPI バックエンド
EDINET APIからIR情報を取得し、Xポストの解析を行う
"""

import os
import re
import json
from datetime import datetime, timedelta
from typing import Optional

import httpx
from bs4 import BeautifulSoup
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "../.env"))

app = FastAPI(title="IR Fetch API", version="1.0.0")

# CORS - フロントエンド(localhost:3000)からのアクセスを許可
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

EDINET_API_KEY = os.getenv("EDINET_API_KEY", "")
EDINET_BASE_URL = "https://disclosure2.edinet-fsa.go.jp/api/v2"

# ========== Request/Response モデル ==========

class FetchIRRequest(BaseModel):
    company_name: str

class FetchTweetRequest(BaseModel):
    url: str

class IRResponse(BaseModel):
    company_name: str
    content: str
    source: str
    error: Optional[str] = None

class TweetResponse(BaseModel):
    tweet_content: str
    detected_company: Optional[str] = None
    ir_data: Optional[IRResponse] = None
    error: Optional[str] = None

# ========== EDINET API ==========

async def search_edinet_company(company_name: str) -> Optional[dict]:
    """EDINET APIで企業を検索し、最新の有価証券報告書を取得"""
    if not EDINET_API_KEY:
        return None

    # 直近1年分の書類一覧を検索
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            # 過去365日分を検索
            for days_ago in range(0, 365, 30):
                date = (datetime.now() - timedelta(days=days_ago)).strftime("%Y-%m-%d")
                params = {
                    "date": date,
                    "type": 2,  # 書類一覧（メタデータのみ）
                    "Subscription-Key": EDINET_API_KEY,
                }
                resp = await client.get(f"{EDINET_BASE_URL}/documents.json", params=params)
                if resp.status_code != 200:
                    continue

                data = resp.json()
                results = data.get("results", [])

                for doc in results:
                    filer_name = doc.get("filerName", "")
                    doc_type = doc.get("docTypeCode", "")
                    # 有価証券報告書 (120) または 四半期報告書 (140)
                    if doc_type in ("120", "140") and company_name in filer_name:
                        return doc

    except Exception as e:
        print(f"EDINET search error: {e}")

    return None


async def fetch_edinet_document(doc_id: str) -> Optional[str]:
    """EDINET書類IDからテキストを取得"""
    if not EDINET_API_KEY:
        return None

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            # type=5 でXBRL inline HTML取得
            params = {"type": 5, "Subscription-Key": EDINET_API_KEY}
            resp = await client.get(
                f"{EDINET_BASE_URL}/documents/{doc_id}", params=params
            )
            if resp.status_code != 200:
                return None

            # ZIPファイルが返るケースがあるため、テキスト抽出
            content_type = resp.headers.get("content-type", "")
            if "html" in content_type or "xml" in content_type:
                soup = BeautifulSoup(resp.text, "lxml")
                # 本文テキストを抽出（先頭5000文字）
                text = soup.get_text(separator="\n", strip=True)
                return text[:8000]

    except Exception as e:
        print(f"EDINET document fetch error: {e}")

    return None


# ========== Web スクレイピング フォールバック ==========

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/120.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "ja,en-US;q=0.9,en;q=0.8",
}


async def search_ir_page_web(company_name: str) -> Optional[str]:
    """企業名でIRページをWeb検索してスクレイピング"""
    try:
        async with httpx.AsyncClient(timeout=30.0, headers=HEADERS, follow_redirects=True) as client:
            # DuckDuckGo HTML 検索
            search_query = f"{company_name} IR 投資家情報 site:*.co.jp OR site:*.com"
            search_url = f"https://html.duckduckgo.com/html/?q={httpx.URL(search_query)}"
            resp = await client.get(search_url)

            if resp.status_code != 200:
                return None

            soup = BeautifulSoup(resp.text, "html.parser")
            links = []
            for a in soup.select("a.result__url"):
                href = a.get("href", "")
                if href and ("ir" in href.lower() or "investor" in href.lower()):
                    links.append(href)

            if not links:
                # 通常の結果リンクも対象に
                for a in soup.select("a.result__a"):
                    href = a.get("href", "")
                    if href:
                        links.append(href)

            # 最初のリンクをスクレイピング
            for link in links[:3]:
                try:
                    page_resp = await client.get(link)
                    if page_resp.status_code == 200:
                        page_soup = BeautifulSoup(page_resp.text, "html.parser")
                        # script/style を除去
                        for tag in page_soup(["script", "style", "nav", "footer", "header"]):
                            tag.decompose()
                        text = page_soup.get_text(separator="\n", strip=True)
                        # 意味のありそうなテキストのみ（100文字以上の段落）
                        lines = [l.strip() for l in text.split("\n") if len(l.strip()) > 50]
                        result = "\n".join(lines[:80])
                        if len(result) > 200:
                            return result[:6000]
                except Exception:
                    continue

    except Exception as e:
        print(f"Web search error: {e}")

    return None


# ========== IR フェッチ（モックデータ付きフォールバック） ==========

SAMPLE_IR_DATA = {
    "default": """
【事業概要】
当社は主にB2B向けのSaaSプロダクトおよびコンサルティングサービスを提供しています。

【収益構造】
- サブスクリプション収益：月次・年次契約による安定収益（売上の約60%）
- プロフェッショナルサービス：導入支援・カスタマイズ（売上の約30%）
- その他：ライセンス・保守（売上の約10%）

【財務ハイライト（直近決算）】
- 売上高：前年比15%増
- 営業利益率：12%
- 粗利率：68%

【競合優位性】
- 業界特化の深い機能
- 高い顧客継続率（NRR 115%）
- パートナーエコシステム
"""
}


async def fetch_ir_content(company_name: str) -> IRResponse:
    """IR情報を取得（EDINET → Webスクレイピング → フォールバックの順）"""

    # 1. EDINET API試行
    if EDINET_API_KEY:
        try:
            doc_meta = await search_edinet_company(company_name)
            if doc_meta:
                doc_id = doc_meta.get("docID", "")
                text = await fetch_edinet_document(doc_id)
                if text and len(text) > 200:
                    return IRResponse(
                        company_name=company_name,
                        content=text,
                        source="EDINET（有価証券報告書）",
                    )
        except Exception as e:
            print(f"EDINET error: {e}")

    # 2. Webスクレイピング試行
    try:
        web_content = await search_ir_page_web(company_name)
        if web_content and len(web_content) > 200:
            return IRResponse(
                company_name=company_name,
                content=web_content,
                source="公式IRページ（Web）",
            )
    except Exception as e:
        print(f"Web scraping error: {e}")

    # 3. フォールバック：サンプルデータ
    return IRResponse(
        company_name=company_name,
        content=f"【{company_name}】\n{SAMPLE_IR_DATA['default']}",
        source="サンプルデータ（実際のAPI接続が必要です）",
        error="IR情報の自動取得に失敗しました。サンプルデータを表示しています。",
    )


# ========== X（Twitter）スクレイピング ==========

COMPANY_PATTERNS = [
    r"[$＄]([A-Z]{2,6})",          # ティッカーシンボル
    r"【(.{2,20}?)】",               # 【企業名】
    r"「(.{2,20}?(?:株式会社|HD|ホールディングス))」",  # 「企業名」
    r"(.{2,20}?(?:株式会社|㈱|HD))(?:の|が|は|を)",    # 企業名の/が/は/を
]


async def scrape_tweet(url: str) -> Optional[str]:
    """Xの投稿URLからテキストを取得"""
    # Twitter/Xのスクレイピングは認証が必要なため、URLからIDを抽出してOembed APIを試みる
    tweet_id = None
    match = re.search(r"/status/(\d+)", url)
    if match:
        tweet_id = match.group(1)

    if not tweet_id:
        return None

    try:
        async with httpx.AsyncClient(timeout=15.0, headers=HEADERS, follow_redirects=True) as client:
            # Twitter oEmbed API（認証不要）
            oembed_url = f"https://publish.twitter.com/oembed?url={url}&omit_script=true"
            resp = await client.get(oembed_url)
            if resp.status_code == 200:
                data = resp.json()
                html_content = data.get("html", "")
                soup = BeautifulSoup(html_content, "html.parser")
                return soup.get_text(separator=" ", strip=True)
    except Exception as e:
        print(f"Tweet fetch error: {e}")

    return None


def detect_company_from_text(text: str) -> Optional[str]:
    """テキストから企業名を抽出"""
    for pattern in COMPANY_PATTERNS:
        match = re.search(pattern, text)
        if match:
            return match.group(1).strip()
    return None


# ========== エンドポイント ==========

@app.get("/health")
async def health_check():
    return {"status": "ok", "timestamp": datetime.now().isoformat()}


@app.post("/fetch-ir", response_model=IRResponse)
async def fetch_ir(request: FetchIRRequest):
    """企業名からIR情報を取得"""
    if not request.company_name or len(request.company_name.strip()) < 2:
        raise HTTPException(status_code=400, detail="企業名を入力してください")

    company_name = request.company_name.strip()
    return await fetch_ir_content(company_name)


@app.post("/fetch-tweet", response_model=TweetResponse)
async def fetch_tweet(request: FetchTweetRequest):
    """XポストURLからツイート内容を取得し、企業情報があればIRも取得"""
    url = request.url.strip()

    # URLバリデーション
    if not re.match(r"https?://(twitter\.com|x\.com)/", url):
        raise HTTPException(
            status_code=400,
            detail="有効なX（Twitter）のURLを入力してください",
        )

    tweet_text = await scrape_tweet(url)
    if not tweet_text:
        return TweetResponse(
            tweet_content="",
            error="ツイートの取得に失敗しました。URLを確認するか、手動で企業名を入力してください。",
        )

    detected_company = detect_company_from_text(tweet_text)
    ir_data = None

    if detected_company:
        ir_data = await fetch_ir_content(detected_company)

    return TweetResponse(
        tweet_content=tweet_text,
        detected_company=detected_company,
        ir_data=ir_data,
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
