
import re
import json
import httpx
from collections import Counter


OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"

STOP_WORDS = {
    "the", "and", "for", "with", "this", "that",
    "from", "are", "our", "your", "you", "about",
    "have", "has", "was", "were", "will", "can",
    "not", "but", "all", "their", "they", "them",
    "into", "more", "yourself", "also", "than",
    "then", "when", "what", "which", "where"
}


def extract_seo_keywords(text):
    words = re.findall(r"\b[a-zA-Z]{4,}\b", text.lower())

    keywords = [
        word for word in words
        if word not in STOP_WORDS
    ]

    return Counter(keywords)


def generate_seo_research(website_data):

    title = website_data.get("title", "")
    description = website_data.get("description", "")
    content = website_data.get("content", "")
    headings = website_data.get("headings", [])

    full_text = (
        title + " " +
        description + " " +
        " ".join(headings) + " " +
        content
    )

    keyword_counts = extract_seo_keywords(full_text)

    top_keywords = [
        {
            "keyword": keyword,
            "frequency": count
        }
        for keyword, count in keyword_counts.most_common(15)
    ]

    content_topics = [
        f"Complete Guide to {keyword.title()}"
        for keyword, count in keyword_counts.most_common(5)
    ]

    # Transparent SEO completeness score
    seo_score = 0

    if title:
        seo_score += 25

    if description:
        seo_score += 25

    if headings:
        seo_score += 25

    if content:
        seo_score += 25

    recommendations = []

    if not title:
        recommendations.append("Add an SEO-friendly page title.")

    if not description:
        recommendations.append("Add a meta description.")

    if not headings:
        recommendations.append("Use meaningful H1, H2 and H3 headings.")

    if len(content) < 300:
        recommendations.append(
            "Add more useful and relevant website content."
        )

    if not recommendations:
        recommendations.append(
            "Basic SEO elements are present. Review keyword relevance and content quality."
        )

    # Prepare website information for AI
    prompt = f"""
You are an expert SEO strategist.

Analyze this website and provide practical SEO recommendations.

Website: {website_data.get("website", "")}
Domain: {website_data.get("domain", "")}
Title: {title}
Description: {description}
Headings: {headings}
Website Content: {content[:3500]}

Extracted Keywords: {top_keywords}

Provide:
1. Relevant keyword opportunities.
2. Long-tail keyword suggestions.
3. Search intent for suggested keywords.
4. SEO content topics.
5. Practical SEO recommendations.
6. Main SEO strengths and weaknesses.

Do not invent search volume, keyword difficulty, rankings,
or traffic statistics. Base your analysis only on supplied information.
If information is missing, clearly mention it.

Return valid JSON only in this format:

{{
  "keyword_opportunities": [
    {{
      "keyword": "example keyword",
      "search_intent": "Informational",
      "reason": "Why this keyword is relevant"
    }}
  ],
  "long_tail_keywords": [
    "example long tail keyword"
  ],
  "content_topics": [
    "Example SEO article topic"
  ],
  "recommendations": [
    "Example SEO recommendation"
  ],
  "strengths": [
    "Example SEO strength"
  ],
  "weaknesses": [
    "Example SEO weakness"
  ],
  "overall_assessment": "Brief SEO assessment"
}}

Provide up to 8 keyword opportunities, 8 long-tail keywords,
8 content topics and 8 recommendations.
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
            "temperature": 0.3,
            "num_predict": 3000
        }
    }

    try:
        with httpx.Client(timeout=240) as client:
            response = client.post(
                OLLAMA_URL,
                json=payload
            )
            response.raise_for_status()

        ai_result = json.loads(
            response.json()["message"]["content"]
        )

        keyword_opportunities = ai_result.get(
            "keyword_opportunities", []
        )

        long_tail_keywords = ai_result.get(
            "long_tail_keywords", []
        )

        ai_topics = ai_result.get("content_topics", [])
        ai_recommendations = ai_result.get("recommendations", [])

        if not isinstance(keyword_opportunities, list):
            raise ValueError("Invalid keyword opportunities.")

        if not isinstance(long_tail_keywords, list):
            raise ValueError("Invalid long-tail keywords.")

        if not isinstance(ai_topics, list):
            raise ValueError("Invalid content topics.")

        if not isinstance(ai_recommendations, list):
            raise ValueError("Invalid recommendations.")

        return {
            "website": website_data.get("website"),
            "domain": website_data.get("domain"),
            "seo_score": seo_score,
            "top_keywords": top_keywords,
            "content_topics": ai_topics[:8] or content_topics,
            "recommendations": ai_recommendations[:8] or recommendations,
            "keyword_opportunities": keyword_opportunities[:8],
            "long_tail_keywords": long_tail_keywords[:8],
            "strengths": ai_result.get("strengths", []),
            "weaknesses": ai_result.get("weaknesses", []),
            "overall_assessment": ai_result.get(
                "overall_assessment", ""
            ),
            "mode": "local_llm",
            "model": MODEL_NAME
        }

    except Exception as error:
        print(f"SEO AI error: {error}")

        return {
            "website": website_data.get("website"),
            "domain": website_data.get("domain"),
            "seo_score": seo_score,
            "top_keywords": top_keywords,
            "content_topics": content_topics,
            "recommendations": recommendations,
            "keyword_opportunities": [],
            "long_tail_keywords": [],
            "strengths": [],
            "weaknesses": [],
            "overall_assessment": (
                "SEO analysis completed using the rule-based fallback."
            ),
            "mode": "rule_based_fallback",
            "model": MODEL_NAME
        }
