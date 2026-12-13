
import json
import httpx
from datetime import date, timedelta


OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"

CONTENT_TEMPLATES = [
    {
        "platform": "Instagram",
        "format": "Carousel",
        "theme": "Product or Service Spotlight",
        "caption": "Discover how our solutions can make a difference. Explore what we offer!",
        "cta": "Learn More"
    },
    {
        "platform": "Facebook",
        "format": "Image Post",
        "theme": "Brand Awareness",
        "caption": "Get to know our brand and what makes us different. Follow us for more updates!",
        "cta": "Follow Us"
    },
    {
        "platform": "LinkedIn",
        "format": "Professional Article",
        "theme": "Industry Insights",
        "caption": "Explore important industry trends and practical insights from our team.",
        "cta": "Read More"
    },
    {
        "platform": "Instagram",
        "format": "Reel",
        "theme": "Behind the Scenes",
        "caption": "Take a look behind the scenes and discover the people and process behind our brand.",
        "cta": "Share This Reel"
    },
    {
        "platform": "Facebook",
        "format": "Poll",
        "theme": "Audience Engagement",
        "caption": "We want to hear from you! Share your thoughts in the comments.",
        "cta": "Vote Now"
    },
    {
        "platform": "Instagram",
        "format": "Story",
        "theme": "Customer Engagement",
        "caption": "What matters most to you? Tell us through our story!",
        "cta": "Reply Now"
    },
    {
        "platform": "LinkedIn",
        "format": "Case Study",
        "theme": "Customer Success",
        "caption": "Discover how businesses can overcome challenges with the right solutions.",
        "cta": "Connect With Us"
    },
    {
        "platform": "Instagram",
        "format": "Infographic",
        "theme": "Educational Content",
        "caption": "Here are some useful tips and insights you should know.",
        "cta": "Save This Post"
    },
    {
        "platform": "Facebook",
        "format": "Video",
        "theme": "Product Demonstration",
        "caption": "See how our products or services work in action.",
        "cta": "Explore Now"
    },
    {
        "platform": "LinkedIn",
        "format": "Text Post",
        "theme": "Thought Leadership",
        "caption": "Sharing ideas, experiences and perspectives that matter in our industry.",
        "cta": "Share Your Opinion"
    }
]


def generate_fallback_calendar(
    business_name: str,
    industry: str,
    platforms: list,
    start_date: date
):
    selected_templates = [
        item for item in CONTENT_TEMPLATES
        if item["platform"] in platforms
    ]

    calendar = []

    for day in range(30):
        content = selected_templates[day % len(selected_templates)].copy()

        content["day"] = day + 1
        content["date"] = (
            start_date + timedelta(days=day)
        ).isoformat()
        content["business_name"] = business_name
        content["industry"] = industry

        calendar.append(content)

    return calendar


def generate_content_calendar(
    business_name: str,
    industry: str,
    platforms: list,
    start_date: date = None
):
    if not business_name.strip():
        raise ValueError("Business name is required.")

    if not platforms:
        raise ValueError("Select at least one marketing platform.")

    start_date = start_date or date.today()

    valid_platforms = ["Instagram", "Facebook", "LinkedIn", "Google"]
    platforms = [
        platform for platform in platforms
        if platform in valid_platforms
    ]

    if not platforms:
        raise ValueError("No valid content platforms selected.")

    prompt = f"""
You are an expert digital marketing content strategist.

Create a unique 30-day social media content calendar.

Business name: {business_name}
Industry: {industry}
Platforms: {", ".join(platforms)}

Requirements:
1. Generate exactly 30 content entries.
2. Use only the platforms provided.
3. Make every theme and caption relevant to the business and industry.
4. Avoid repeating captions and themes.
5. Use suitable formats such as Reels, Carousels, Stories,
   Image Posts, Videos, Articles and Infographics.
6. Include engaging captions and clear calls to action.
7. Use a balanced content mix: educational, promotional,
   engagement, brand awareness and industry insights.
8. Do not invent customer testimonials, statistics or facts.

Return valid JSON only, using this structure:

{{
  "calendar": [
    {{
      "day": 1,
      "platform": "Instagram",
      "format": "Reel",
      "theme": "Example theme",
      "caption": "Example caption",
      "cta": "Learn More"
    }}
  ]
}}

Return exactly 30 entries.
Do not include Markdown or explanations.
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
            "temperature": 0.5,
            "num_predict": 6000
        }
    }

    try:
        with httpx.Client(timeout=240) as client:
            response = client.post(
                OLLAMA_URL,
                json=payload
            )
            response.raise_for_status()

        result = response.json()
        ai_content = result["message"]["content"]
        ai_result = json.loads(ai_content)

        ai_calendar = ai_result.get("calendar", [])

        if not isinstance(ai_calendar, list) or len(ai_calendar) != 30:
            raise ValueError("AI did not generate exactly 30 entries.")

        calendar = []

        for index, item in enumerate(ai_calendar):
            platform = item.get("platform", "")

            if platform not in platforms:
                raise ValueError("AI returned an unselected platform.")

            required_fields = ["format", "theme", "caption", "cta"]

            if not all(
                isinstance(item.get(field), str) and item[field].strip()
                for field in required_fields
            ):
                raise ValueError("AI returned incomplete content.")

            calendar.append({
                "day": index + 1,
                "date": (
                    start_date + timedelta(days=index)
                ).isoformat(),
                "business_name": business_name,
                "industry": industry,
                "platform": platform,
                "format": item["format"],
                "theme": item["theme"],
                "caption": item["caption"],
                "cta": item["cta"]
            })

        return {
            "business_name": business_name,
            "industry": industry,
            "duration": "30 Days",
            "total_posts": len(calendar),
            "platforms": platforms,
            "calendar": calendar,
            "mode": "local_llm",
            "model": MODEL_NAME
        }

    except Exception as error:
        print(f"Content calendar AI error: {error}")

        calendar = generate_fallback_calendar(
            business_name,
            industry,
            platforms,
            start_date
        )

        return {
            "business_name": business_name,
            "industry": industry,
            "duration": "30 Days",
            "total_posts": len(calendar),
            "platforms": platforms,
            "calendar": calendar,
            "mode": "rule_based_fallback",
            "model": MODEL_NAME
        }
