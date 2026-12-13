
def generate_campaign_strategy(
    business_name: str,
    industry: str,
    objective: str,
    target_audience: str,
    budget: float
):
    if not business_name.strip():
        raise ValueError("Business name is required.")

    if budget <= 0:
        raise ValueError("Budget must be greater than zero.")

    platform_recommendations = {
        "Brand Awareness": ["Instagram", "Facebook", "YouTube"],
        "Lead Generation": ["LinkedIn", "Google Ads", "Facebook"],
        "Website Traffic": ["Google Ads", "Instagram", "Facebook"],
        "Sales": ["Google Ads", "Instagram", "Facebook"]
    }

    platforms = platform_recommendations.get(
        objective,
        ["Instagram", "Facebook", "Google Ads"]
    )

    allocation = {
        "Instagram": 30,
        "Facebook": 25,
        "Google Ads": 30,
        "LinkedIn": 15
    }

    selected_total = sum(
        allocation.get(platform, 0)
        for platform in platforms
    )

    if selected_total == 0:
        raise ValueError("No valid platform allocation available.")

    budget_plan = []

    for index, platform in enumerate(platforms):
        if index == len(platforms) - 1:
            amount = round(
                budget - sum(item["amount"] for item in budget_plan), 2
            )
            percentage = round(amount / budget * 100, 2)
        else:
            percentage = round(
                allocation[platform] / selected_total * 100, 2
            )
            amount = round(budget * percentage / 100, 2)

        budget_plan.append({
            "platform": platform,
            "percentage": percentage,
            "amount": amount
        })

    return {
        "business_name": business_name,
        "industry": industry,
        "campaign_objective": objective,
        "target_audience": target_audience,
        "total_budget": budget,
        "recommended_platforms": platforms,
        "budget_allocation": budget_plan,
        "campaign_recommendations": [
            f"Create targeted {objective.lower()} campaigns.",
            f"Develop content relevant to the {industry} industry.",
            f"Target the audience segment: {target_audience}.",
            "Monitor campaign performance regularly.",
            "Optimize spending based on campaign results."
        ],
        "mode": "rule_based_demo"
    }
