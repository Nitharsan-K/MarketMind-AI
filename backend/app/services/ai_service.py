
import json
import httpx


OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"


async def generate_marketing_analysis(website_data: dict):

    website_information = {
        "domain": website_data.get("domain", ""),
        "title": website_data.get("title", ""),
        "description": website_data.get("description", ""),
        "headings": website_data.get("headings", []),
        "content": website_data.get("content", "")[:4000]
    }

    prompt = f"""
You are an expert digital marketing strategist.

Analyze the following website information and create a
business-specific digital marketing strategy.

Website information:
{json.dumps(website_information, ensure_ascii=False)}

Return ONLY valid JSON using exactly this structure:

{{
    "business_name": "Business name",
    "industry": "Industry",
    "business_description": "Business description",
    "products_services": ["Product or service 1"],
    "brand_positioning": "Brand positioning analysis",
    "usp": "Unique selling proposition",
    "target_audience": [
        {{
            "persona": "Persona name",
            "age_group": "Age range",
            "interests": ["Interest 1", "Interest 2"],
            "needs": ["Need 1", "Need 2"]
        }}
    ],
    "marketing_gaps": [
        "Marketing gap 1",
        "Marketing gap 2"
    ],
    "recommendations": [
        "Recommendation 1",
        "Recommendation 2"
    ]
}}

Instructions:
- Analyze only the information provided.
- Do not invent unsupported business facts.
- If information is missing, clearly state that it needs verification.
- Create relevant customer personas based on reasonable assumptions.
- Provide practical marketing recommendations.
- Return valid JSON only, without Markdown.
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

    ai_text = result["message"]["content"]

    analysis = json.loads(ai_text)

    analysis["mode"] = "local_llm"
    analysis["model"] = MODEL_NAME

    return analysis
