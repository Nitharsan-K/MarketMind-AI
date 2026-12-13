import logging

logger = logging.getLogger(__name__)
import httpx

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, HttpUrl

from app.services.website_service import analyze_website
from app.services.ai_service import generate_marketing_analysis

from app.services.competitor_service import (
    compare_competitors,
    generate_competitor_suggestions
)

from datetime import date
from app.services.content_service import generate_content_calendar

from app.services.seo_service import generate_seo_research

from fastapi.responses import StreamingResponse
from app.services.report_service import generate_strategy_report

from app.services.campaign_service import generate_campaign_strategy

from app.services.evaluation_service import evaluate_marketing_strategy

from app.services.platform_strategy_service import generate_platform_strategies


router = APIRouter(
    prefix="/api/v1/website",
    tags=["Website Analyzer"]
)


class WebsiteRequest(BaseModel):
    url: HttpUrl

class CompetitorRequest(BaseModel):
    competitor1_url: HttpUrl
    competitor2_url: HttpUrl

class CompetitorDiscoveryRequest(BaseModel):
    business_name: str
    industry: str
    website_description: str = ""
    target_audience: str = ""

class ContentCalendarRequest(BaseModel):
    business_name: str
    industry: str
    platforms: list[str]
    start_date: date | None = None

class CampaignRequest(BaseModel):
    business_name: str
    industry: str
    objective: str
    target_audience: str
    budget: float

class StrategyEvaluationRequest(BaseModel):
    brand_positioning: str = ""
    usp: str = ""
    seo_score: int = 0
    competitor_insights: str = ""
    campaign_objective: str = ""

@router.post("/analyze")
async def website_analysis(request: WebsiteRequest):
    try:
        result = await analyze_website(str(request.url))
        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Website returned HTTP status {error.response.status_code}."
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to the website."
        )

@router.post("/analyze-strategy")
async def analyze_marketing_strategy(request: WebsiteRequest):
    try:
        # First extract the website content.
        website_data = await analyze_website(str(request.url))

        # Then generate AI marketing insights.
        ai_result = await generate_marketing_analysis(website_data)

        return {
            "website_data": website_data,
            "marketing_analysis": ai_result,
            "status": "success"
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Website returned HTTP status {error.response.status_code}."
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to the website."
        )

    except Exception as error:
        logger.exception("AI marketing analysis failed")

        raise HTTPException(
            status_code=500,
            detail=f"AI analysis failed: {str(error)}"
    )
@router.post("/competitors/compare")
async def competitor_comparison(request: CompetitorRequest):
    try:
        result = await compare_competitors(
            str(request.competitor1_url),
            str(request.competitor2_url)
        )

        return {
            "status": "success",
            "comparison_result": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Website returned HTTP status {error.response.status_code}."
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to one of the competitor websites."
        )
    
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
- Do not invent website URLs or claim that a competitor is verified.
- Clearly state that suggestions require independent verification.
- Do not invent market share, revenue or statistics.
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
    ai_result = json.loads(result["message"]["content"])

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

@router.post("/content-calendar/generate")
async def create_content_calendar(request: ContentCalendarRequest):
    try:
        allowed_platforms = ["Instagram", "Facebook", "LinkedIn"]

        if not all(
            platform in allowed_platforms
            for platform in request.platforms
        ):
            raise ValueError("Invalid platform selected.")

        result = generate_content_calendar(
            business_name=request.business_name,
            industry=request.industry,
            platforms=request.platforms,
            start_date=request.start_date
        )

        return {
            "status": "success",
            "content_calendar": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
@router.post("/seo/research")
async def seo_research(request: WebsiteRequest):

    try:
        website_data = await analyze_website(str(request.url))

        result = generate_seo_research(website_data)

        return {
            "status": "success",
            "seo_analysis": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        logger.exception("SEO research failed")
        raise HTTPException(
            status_code=500,
            detail=f"SEO research failed: {str(error)}"
        )

@router.post("/reports/generate")
async def create_strategy_report(request: WebsiteRequest):
    try:
        # 1. Website analysis
        website_data = await analyze_website(str(request.url))

        # 2. AI marketing analysis
        marketing_data = await generate_marketing_analysis(
            website_data
        )

        # 3. SEO research
        seo_data = generate_seo_research(website_data)

        business_name = (
            marketing_data.get("business_name")
            or website_data.get("title")
            or website_data.get("domain")
            or "Unknown Business"
        )

        industry = (
            marketing_data.get("industry")
            or "Industry not identified"
        )

        target_audience = marketing_data.get(
            "target_audience", []
        )

        if isinstance(target_audience, (dict, list)):
            target_audience_text = str(target_audience)
        else:
            target_audience_text = str(target_audience)

        # 4. Competitor discovery
        competitor_data = {}

        try:
            competitor_data = await generate_competitor_suggestions(
                business_name=business_name,
                industry=industry,
                website_description=website_data.get(
                    "description", ""
                ),
                target_audience=target_audience_text
            )
        except Exception:
            logger.exception("Competitor discovery failed")
            competitor_data = {
                "status": "Competitor discovery unavailable"
            }

        # 5. Platform-specific strategies
        platform_data = {}

        try:
            platform_data = await generate_platform_strategies(
                business_name=business_name,
                industry=industry,
                brand_positioning=marketing_data.get(
                    "brand_positioning", ""
                ),
                usp=marketing_data.get("usp", ""),
                target_audience=target_audience_text,
                marketing_goal="Lead Generation"
            )
        except Exception:
            logger.exception("Platform strategy generation failed")
            platform_data = {
                "status": "Platform strategy generation unavailable"
            }

        # 6. Prepare report data
        report_data = {
            "business": {
                "business_name": business_name,
                "industry": industry,
                "website": website_data.get("website"),
                "domain": website_data.get("domain"),
                "title": website_data.get("title"),
                "description": website_data.get("description"),
                "SEO Completeness Score": (
                    str(seo_data.get("seo_score", 0)) + "/100"
                )
            },

            "brand_positioning": marketing_data.get(
                "brand_positioning"
            ),

            "usp": marketing_data.get("usp"),

            "target_audience": target_audience,

            "website_headings": website_data.get(
                "headings", []
            ),

            "seo_keywords": seo_data.get(
                "top_keywords", []
            ),

            "seo_analysis": {
                "SEO Score": seo_data.get("seo_score"),
                "Keyword Opportunities": seo_data.get(
                    "keyword_opportunities", []
                ),
                "Long Tail Keywords": seo_data.get(
                    "long_tail_keywords", []
                ),
                "Content Topics": seo_data.get(
                    "content_topics", []
                ),
                "SEO Strengths": seo_data.get(
                    "strengths", []
                ),
                "SEO Weaknesses": seo_data.get(
                    "weaknesses", []
                ),
                "Overall Assessment": seo_data.get(
                    "overall_assessment", ""
                )
            },

            "competitor_analysis": competitor_data,

            "platform_strategies": platform_data.get(
                "platform_strategies", platform_data
            ),

            "recommendations": (
                marketing_data.get("recommendations", [])
                + seo_data.get("recommendations", [])
            )
        }

        # 7. Generate PDF
        pdf_buffer = generate_strategy_report(report_data)

        return StreamingResponse(
            pdf_buffer,
            media_type="application/pdf",
            headers={
                "Content-Disposition":
                "attachment; filename=MarketMind_Strategy_Report.pdf"
            }
        )

    except Exception as error:
        logger.exception("Report generation failed")

        raise HTTPException(
            status_code=500,
            detail=f"Report generation failed: {str(error)}"
        )

@router.post("/campaign/generate")
async def create_campaign(request: CampaignRequest):
    try:
        result = generate_campaign_strategy(
            business_name=request.business_name,
            industry=request.industry,
            objective=request.objective,
            target_audience=request.target_audience,
            budget=request.budget
        )

        return {
            "status": "success",
            "campaign_strategy": result
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        logger.exception("Campaign generation failed")
        raise HTTPException(
            status_code=500,
            detail=f"Campaign generation failed: {str(error)}"
        )
@router.post("/strategy/evaluate")
async def evaluate_strategy(request: StrategyEvaluationRequest):
    try:
        result = evaluate_marketing_strategy(
            brand_positioning=request.brand_positioning,
            usp=request.usp,
            seo_score=request.seo_score,
            competitor_insights=request.competitor_insights,
            campaign_objective=request.campaign_objective
        )

        return {
            "status": "success",
            "evaluation": result
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        logger.exception("Strategy evaluation failed")
        raise HTTPException(
            status_code=500,
            detail=f"Strategy evaluation failed: {str(error)}"
        )

@router.post("/competitors/discover")
async def discover_competitors(request: CompetitorDiscoveryRequest):
    try:
        result = await generate_competitor_suggestions(
            business_name=request.business_name,
            industry=request.industry,
            website_description=request.website_description,
            target_audience=request.target_audience
        )

        return {
            "status": "success",
            "discovery_result": result
        }

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Unable to generate competitor suggestions. Check that Ollama is running."
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

class PlatformStrategyRequest(BaseModel):
    business_name: str
    industry: str
    brand_positioning: str = ""
    usp: str = ""
    target_audience: str = ""
    marketing_goal: str = "Lead Generation"


@router.post("/platform-strategies/generate")
async def generate_platform_strategy(request: PlatformStrategyRequest):
    try:
        result = await generate_platform_strategies(
            business_name=request.business_name,
            industry=request.industry,
            brand_positioning=request.brand_positioning,
            usp=request.usp,
            target_audience=request.target_audience,
            marketing_goal=request.marketing_goal
        )

        return {
            "status": "success",
            "strategy_result": result
        }

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to the local AI service. Check Ollama."
        )

    except ValueError:
        raise HTTPException(
            status_code=502,
            detail="The AI service returned invalid JSON."
        )
