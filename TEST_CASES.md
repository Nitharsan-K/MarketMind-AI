# MarketMind AI – Test Cases

## 1. Testing Overview

The following test cases cover the major functional modules of the MarketMind AI application.

**Testing Environment**
- Frontend: React + Vite
- Backend: FastAPI
- AI Model: Ollama – Qwen 2.5:3B
- Browser: Google Chrome
- API Testing: FastAPI Swagger UI

## 2. Functional Test Cases

| Test ID | Module | Test Scenario | Expected Result |
|---|---|---|---|
| TC01 | Dashboard | Open the application dashboard | Dashboard displays available modules and backend status |
| TC02 | Website Analyzer | Enter a valid website URL | Website information is extracted and displayed |
| TC03 | Website Analyzer | Enter an invalid URL | Appropriate validation error is displayed |
| TC04 | Competitor Analysis | Enter two valid test website URLs | Competitor comparison results are generated |
| TC05 | Competitor Discovery | Enter business name and industry | Potential competitor suggestions are generated |
| TC06 | Content Calendar | Generate a 30-day content calendar | Calendar entries with content ideas and CTAs are displayed |
| TC07 | SEO Research | Analyze a website for SEO opportunities | Keywords, topics, and recommendations are generated |
| TC08 | Strategy Reports | Request a strategy report | PDF report is generated and downloaded |
| TC09 | Campaign Strategy | Generate a campaign with a specified budget | Campaign recommendations and budget allocations are displayed |
| TC10 | Strategy Evaluation | Submit marketing strategy details | Evaluation score and improvement recommendations are displayed |
| TC11 | Platform Strategies | Generate platform-specific strategies | Instagram, Facebook, LinkedIn, and Google strategies are displayed |
| TC12 | API Documentation | Open FastAPI Swagger UI | Available API endpoints and schemas are displayed |

## 3. Test Results

The following modules were successfully tested during application development:

- Dashboard
- Website Analyzer
- Competitor Analysis
- Competitor Discovery
- Content Calendar
- SEO Research
- Strategy Reports
- Campaign Strategy
- Strategy Evaluation
- Platform Strategies
- FastAPI Swagger documentation

Individual test scenarios should be rerun when the application is modified.

## 4. Sample Test Data

**Website URL:**
https://example.com/

**Business Name:**
TechNova

**Industry:**
Technology

**Brand Positioning:**
Affordable technology solutions

**USP:**
Simple and affordable digital solutions

**Target Audience:**
Small business owners

**Campaign Objective:**
Lead Generation

**Sample Budget:**
₹10,000

## 5. Observations

- The frontend communicates with the FastAPI backend.
- Local AI generation is integrated through Ollama.
- The content calendar supports 30-day content generation.
- Campaign budget allocations are calculated according to the selected objective.
- Strategy reports can be downloaded as PDF files.
- Selected modules provide rule-based fallback responses when AI generation is unavailable.

## 6. Limitations

- Competitor discovery suggestions require independent verification.
- Audience overlap is estimated from website content.
- Website analysis depends on website accessibility and content restrictions.
- Live advertising and analytics platform integrations are not included in the current MVP.

## 7. Conclusion

The functional testing process verifies the main workflows of MarketMind AI, including website analysis, competitor intelligence, AI-powered strategy generation, SEO research, campaign planning, and PDF reporting.