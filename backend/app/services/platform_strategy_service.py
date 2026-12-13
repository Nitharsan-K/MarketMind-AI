
import json
import httpx

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"


async def generate_platform_strategies(
    business_name: str,
    industry: str,
    brand_positioning: str,
    usp: str,
    target_audience: str,
    marketing_goal: str
):
    prompt = f"""
You are an expert digital marketing strategist.

Create platform-specific marketing strategies for this business.

Business Name: {business_name}
Industry: {industry}
Brand Positioning: {brand_positioning}
Unique Selling Proposition: {usp}
Target Audience: {target_audience}
Marketing Goal: {marketing_goal}

Generate practical and differentiated strategies for:
1. Instagram
2. Facebook
3. LinkedIn
4. Google

Return valid JSON using exactly this structure:

{{
  "instagram": {{
    "strategy": "",
    "content_formats": [],
    "content_ideas": [],
    "posting_frequency": "",
    "hashtags": [],
    "call_to_action": ""
  }},
  "facebook": {{
    "strategy": "",
    "content_formats": [],
    "content_ideas": [],
    "posting_frequency": "",
    "hashtags": [],
    "call_to_action": ""
  }},
  "linkedin": {{
    "strategy": "",
    "content_formats": [],
    "content_ideas": [],
    "posting_frequency": "",
    "hashtags": [],
    "call_to_action": ""
  }},
  "google": {{
    "strategy": "",
    "content_formats": [],
    "content_ideas": [],
    "posting_frequency": "",
    "hashtags": [],
    "call_to_action": ""
  }}
}}

Keep recommendations realistic, specific to each platform,
and relevant to the stated marketing goal.
Do not invent business facts.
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

    async with httpx.AsyncClient(timeout=240) as client:
        response = await client.post(
            OLLAMA_URL,
            json=payload
        )
        response.raise_for_status()

    result = response.json()
    ai_result = json.loads(result["message"]["content"])

    return {
        "business_name": business_name,
        "marketing_goal": marketing_goal,
        "platform_strategies": ai_result,
        "mode": "local_llm",
        "model": MODEL_NAME
    }
