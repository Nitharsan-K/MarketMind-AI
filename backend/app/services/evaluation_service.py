
import json
import httpx


OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"


def evaluate_marketing_strategy(
    brand_positioning: str,
    usp: str,
    seo_score: int,
    competitor_insights: str,
    campaign_objective: str
):
    # Calculate transparent evaluation score
    score = 0
    strengths = []
    improvements = []

    if brand_positioning.strip():
        score += 20
        strengths.append("Brand positioning information is available.")
    else:
        improvements.append("Define a clear brand positioning.")

    if usp.strip():
        score += 20
        strengths.append("Unique selling proposition is identified.")
    else:
        improvements.append("Develop a clear unique selling proposition.")

    if seo_score >= 75:
        score += 25
        strengths.append("Good basic SEO completeness.")
    elif seo_score >= 50:
        score += 15
        improvements.append("Improve missing SEO elements.")
    else:
        score += 5
        improvements.append("Significantly improve basic SEO completeness.")

    if competitor_insights.strip():
        score += 20
        strengths.append("Competitor insights are available.")
    else:
        improvements.append("Perform competitor analysis.")

    if campaign_objective.strip():
        score += 15
        strengths.append("Campaign objective is defined.")
    else:
        improvements.append("Define a measurable campaign objective.")

    if score >= 80:
        rating = "Strong"
    elif score >= 60:
        rating = "Moderate"
    else:
        rating = "Needs Improvement"

    # Prepare information for local AI
    strategy_data = {
        "brand_positioning": brand_positioning,
        "unique_selling_proposition": usp,
        "seo_score": seo_score,
        "competitor_insights": competitor_insights,
        "campaign_objective": campaign_objective,
        "evaluation_score": score,
        "rating": rating,
        "existing_strengths": strengths,
        "existing_improvements": improvements
    }

    prompt = f"""
You are an expert digital marketing strategy evaluator.

Evaluate the following marketing strategy:

{json.dumps(strategy_data, ensure_ascii=False)}

Return ONLY valid JSON using this structure:

{{
    "ai_assessment": "Detailed assessment of the marketing strategy",
    "strengths": [
        "Strategic strength"
    ],
    "weaknesses": [
        "Strategic weakness"
    ],
    "recommendations": [
        "Actionable recommendation"
    ],
    "overall_feedback": "Final strategic feedback"
}}

Rules:
- Use only the information provided.
- Do not invent business facts or performance results.
- Explain missing information clearly.
- Give practical and actionable recommendations.
- Do not change or invent the evaluation score.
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

    try:
        with httpx.Client(timeout=180) as client:
            response = client.post(
                OLLAMA_URL,
                json=payload
            )

            response.raise_for_status()

            ai_result = json.loads(
                response.json()["message"]["content"]
            )

        return {
            "evaluation_score": score,
            "rating": rating,
            "strengths": strengths,
            "improvements": improvements,
            "ai_assessment": ai_result.get("ai_assessment", ""),
            "ai_strengths": ai_result.get("strengths", []),
            "weaknesses": ai_result.get("weaknesses", []),
            "recommendations": ai_result.get("recommendations", []),
            "overall_feedback": ai_result.get("overall_feedback", ""),
            "mode": "local_llm",
            "model": MODEL_NAME
        }

    except Exception as error:
        return {
            "evaluation_score": score,
            "rating": rating,
            "strengths": strengths,
            "improvements": improvements,
            "ai_assessment": "AI assessment is temporarily unavailable.",
            "ai_strengths": [],
            "weaknesses": [],
            "recommendations": improvements,
            "overall_feedback": (
                "The strategy was evaluated using the "
                "transparent rule-based scoring system."
            ),
            "mode": "rule_based_fallback",
            "model": MODEL_NAME,
            "error": str(error)
        }
