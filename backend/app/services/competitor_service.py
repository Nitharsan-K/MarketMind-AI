
import json
import re
from collections import Counter

import httpx

from app.services.website_service import analyze_website


OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"


STOP_WORDS = {
    "the", "and", "for", "with", "this", "that",
    "from", "are", "our", "your", "you", "about",
    "have", "has", "was", "were", "will", "can",
    "not", "but", "all", "their", "they", "them",
    "into", "more", "than", "when", "what", "which"
}


def extract_keywords(text):
    words = re.findall(r"\b[a-zA-Z]{4,}\b", text.lower())

    return Counter(
        word for word in words
        if word not in STOP_WORDS
    )


def get_website_keywords(website):
    text = (
        website.get("title", "") + " " +
        website.get("description", "") + " " +
        " ".join(website.get("headings", [])) + " " +
        website.get("content", "")
    )

    return extract_keywords(text)


async def generate_competitor_insights(
    competitor1,
    competitor2,
    keywords1,
    keywords2
):
    website_information = {
        "competitor_1": {
            "domain": competitor1["domain"],
            "title": competitor1["title"],
            "description": competitor1["description"],
            "headings": competitor1["headings"],
            "content": competitor1["content"][:2500],
            "keywords": sorted(keywords1.keys())[:20]
        },
        "competitor_2": {
            "domain": competitor2["domain"],
            "title": competitor2["title"],
            "description": competitor2["description"],
            "headings": competitor2["headings"],
            "content": competitor2["content"][:2500],
            "keywords": sorted(keywords2.keys())[:20]
        }
    }

    prompt = f"""
You are an expert competitive marketing strategist.

Analyze these two competing websites.

Website information:
{json.dumps(website_information, ensure_ascii=False)}

Return ONLY valid JSON with this structure:

{{
    "positioning_differences": [
        "Difference between the brands"
    ],
    "content_gaps": [
        "Content opportunity"
    ],
    "seo_gaps": [
        "SEO opportunity"
    ],
    "audience_overlap_analysis": "Explain similarities and differences in their likely audiences.",
    "competitive_advantages": {{
        "{competitor1['domain']}": ["Advantage"],
        "{competitor2['domain']}": ["Advantage"]
    }},
    "marketing_opportunities": [
        {{
            "target": "Competitor domain",
            "opportunity": "Opportunity description"
        }}
    ],
    "differentiated_strategies": {{
        "{competitor1['domain']}": ["Original strategy"],
        "{competitor2['domain']}": ["Original strategy"]
    }}
}}

Rules:
- Use only evidence from the supplied website information.
- Do not invent business facts.
- Clearly identify assumptions and missing information.
- Audience overlap is an estimate, not measured customer data.
- Do not copy competitor content.
- Recommend original strategies for both businesses.
- Return valid JSON only.
"""

    payload = {
        "model": MODEL_NAME,
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "format": "json",
        "stream": False,
        "options": {
            "temperature": 0.3
        }
    }

    async with httpx.AsyncClient(timeout=180) as client:
        response = await client.post(
            OLLAMA_URL,
            json=payload
        )

        response.raise_for_status()

        result = response.json()

    return json.loads(result["message"]["content"])


async def compare_competitors(url1: str, url2: str):

    competitor1 = await analyze_website(url1)
    competitor2 = await analyze_website(url2)

    keywords1 = get_website_keywords(competitor1)
    keywords2 = get_website_keywords(competitor2)

    common_keywords = set(keywords1) & set(keywords2)

    unique_keywords1 = set(keywords1) - set(keywords2)
    unique_keywords2 = set(keywords2) - set(keywords1)

    content1 = competitor1.get("content", "")
    content2 = competitor2.get("content", "")

    domain1 = competitor1["domain"]
    domain2 = competitor2["domain"]

    total_keywords = set(keywords1) | set(keywords2)

    keyword_overlap = (
        round(
            len(common_keywords) / len(total_keywords) * 100,
            2
        )
        if total_keywords else 0
    )

    ai_result = await generate_competitor_insights(
        competitor1,
        competitor2,
        keywords1,
        keywords2
    )

    return {
        "competitor_1": {
            "domain": domain1,
            "title": competitor1["title"],
            "description": competitor1["description"],
            "headings": competitor1["headings"],
            "content_length": len(content1),
            "unique_keywords": sorted(unique_keywords1)[:15]
        },
        "competitor_2": {
            "domain": domain2,
            "title": competitor2["title"],
            "description": competitor2["description"],
            "headings": competitor2["headings"],
            "content_length": len(content2),
            "unique_keywords": sorted(unique_keywords2)[:15]
        },
        "comparison": {
            "shared_keywords": sorted(common_keywords)[:20],
            "shared_keyword_count": len(common_keywords),
            "content_length_leader": (
                domain1 if len(content1) > len(content2)
                else domain2 if len(content2) > len(content1)
                else "Both websites have similar content length"
            ),
            "brand_positioning": {
                domain1: competitor1.get("description", ""),
                domain2: competitor2.get("description", "")
            },
            "estimated_topic_overlap_percentage": keyword_overlap
        },
        "positioning_differences": ai_result.get(
            "positioning_differences", []
        ),
        "content_gaps": ai_result.get("content_gaps", []),
        "seo_gaps": ai_result.get("seo_gaps", []),
        "audience_overlap_analysis": ai_result.get(
            "audience_overlap_analysis", ""
        ),
        "competitor_strengths": ai_result.get(
            "competitive_advantages", {}
        ),
        "marketing_opportunities": ai_result.get(
            "marketing_opportunities", []
        ),
        "differentiated_strategies": ai_result.get(
            "differentiated_strategies", {}
        ),
        "mode": "local_llm",
        "model": MODEL_NAME
    }


# AI Competitor Discovery

async def generate_competitor_suggestions(
    business_name: str,
    industry: str,
    website_description: str = "",
    target_audience: str = ""
):

    prompt = f"""
You are an expert market research analyst.

Suggest up to 5 potential competitors for this business.

Business name: {business_name}
Industry: {industry}
Website description: {website_description}
Target audience: {target_audience}

Return valid JSON only:

{{
    "suggestions": [
        {{
            "competitor_name": "Potential competitor name",
            "reason": "Why this business may compete",
            "search_query": "Search query to verify this competitor"
        }}
    ],
    "market_overview": "Brief overview of the competitive landscape"
}}

Rules:
- Suggest businesses relevant to the stated industry.
- Do not invent website URLs.
- Do not claim suggestions are verified.
- Do not invent market share, revenue or statistics.
- Clearly state that suggestions require independent verification.
- Return JSON only.
"""

    payload = {
        "model": MODEL_NAME,
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "format": "json",
        "stream": False,
        "options": {
            "temperature": 0.3
        }
    }

    async with httpx.AsyncClient(timeout=180) as client:
        response = await client.post(
            OLLAMA_URL,
            json=payload
        )

        response.raise_for_status()

    result = response.json()

    ai_result = json.loads(
        result["message"]["content"]
    )

    return {
        "business_name": business_name,
        "industry": industry,
        "suggestions": ai_result.get("suggestions", []),
        "market_overview": ai_result.get("market_overview", ""),
        "verification_note": (
            "These are AI-generated potential competitors. "
            "Verify each business before using it in a comparison."
        ),
        "mode": "local_llm",
        "model": MODEL_NAME
    }
