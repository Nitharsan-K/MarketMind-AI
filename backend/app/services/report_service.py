
from io import BytesIO
from xml.sax.saxutils import escape
from datetime import datetime

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)


def generate_strategy_report(report_data):

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=0.6 * inch,
        leftMargin=0.6 * inch,
        topMargin=0.7 * inch,
        bottomMargin=0.6 * inch
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "ReportTitle",
        parent=styles["Title"],
        fontSize=24,
        textColor=colors.HexColor("#4338CA"),
        alignment=TA_CENTER,
        spaceAfter=12
    )

    heading_style = ParagraphStyle(
        "SectionHeading",
        parent=styles["Heading2"],
        textColor=colors.HexColor("#4338CA"),
        spaceBefore=14,
        spaceAfter=8
    )

    subheading_style = ParagraphStyle(
        "SubHeading",
        parent=styles["Heading3"],
        textColor=colors.HexColor("#334155"),
        spaceBefore=8,
        spaceAfter=5
    )

    body_style = styles["BodyText"]

    elements = []

    # Report title
    elements.append(
        Paragraph("MarketMind AI", title_style)
    )

    elements.append(
        Paragraph(
            "Digital Marketing Strategy Report",
            ParagraphStyle(
                "Subtitle",
                parent=styles["Normal"],
                alignment=TA_CENTER,
                fontSize=12
            )
        )
    )

    elements.append(Spacer(1, 10))

    elements.append(
        Paragraph(
            f"Generated on: {datetime.now().strftime('%d %B %Y')}",
            ParagraphStyle(
                "DateStyle",
                parent=styles["Normal"],
                alignment=TA_CENTER,
                fontSize=9,
                textColor=colors.grey
            )
        )
    )

    elements.append(Spacer(1, 25))

    # Safely format nested content
    def add_content(content, level=0):

        if content is None or content == "":
            return

        if isinstance(content, dict):

            rows = []

            for key, value in content.items():

                if value is None or value == "":
                    continue

                if isinstance(value, (dict, list)):

                    elements.append(
                        Paragraph(
                            escape(str(key).replace("_", " ").title()),
                            subheading_style
                        )
                    )

                    add_content(value, level + 1)

                else:

                    rows.append([
                        Paragraph(
                            escape(str(key).replace("_", " ").title()),
                            body_style
                        ),
                        Paragraph(
                            escape(str(value)),
                            body_style
                        )
                    ])

            if rows:

                table = Table(
                    rows,
                    colWidths=[2 * inch, 4.5 * inch],
                    repeatRows=0,
                    hAlign="LEFT"
                )

                table.setStyle(TableStyle([
                    (
                        "BACKGROUND",
                        (0, 0),
                        (0, -1),
                        colors.HexColor("#EEF2FF")
                    ),
                    (
                        "GRID",
                        (0, 0),
                        (-1, -1),
                        0.5,
                        colors.lightgrey
                    ),
                    (
                        "VALIGN",
                        (0, 0),
                        (-1, -1),
                        "TOP"
                    ),
                    (
                        "PADDING",
                        (0, 0),
                        (-1, -1),
                        8
                    )
                ]))

                elements.append(table)
                elements.append(Spacer(1, 8))

        elif isinstance(content, list):

            for item in content:

                if isinstance(item, (dict, list)):

                    add_content(item, level + 1)

                else:

                    elements.append(
                        Paragraph(
                            f"&#8226; {escape(str(item))}",
                            body_style
                        )
                    )

                    elements.append(Spacer(1, 5))

        else:

            elements.append(
                Paragraph(
                    escape(str(content)),
                    body_style
                )
            )

            elements.append(Spacer(1, 5))

    # Main report sections
    sections = [
        ("1. Business Information", "business"),
        ("2. Brand Positioning", "brand_positioning"),
        ("3. Unique Selling Proposition", "usp"),
        ("4. Target Audience", "target_audience"),
        ("5. SEO Keywords", "seo_keywords"),
        ("6. Marketing Recommendations", "recommendations"),
        ("7. Website Headings", "website_headings"),
        ("8. SEO Analysis", "seo_analysis"),
        ("9. Competitor Analysis", "competitor_analysis"),
        ("10. Campaign Strategy", "campaign_strategy"),
        ("11. Strategy Evaluation", "evaluation"),
        ("12. Content Calendar", "content_calendar"),
        ("13. Platform-Specific Strategies", "platform_strategies")
    ]

    for title, key in sections:

        content = report_data.get(key)

        if content is not None and content != "":

            elements.append(
                Paragraph(escape(title), heading_style)
            )

            add_content(content)

            elements.append(Spacer(1, 10))

    # Footer
    elements.append(Spacer(1, 20))

    elements.append(
        Paragraph(
            "Generated by MarketMind AI | Digital Marketing Strategy Platform",
            ParagraphStyle(
                "Footer",
                parent=styles["Normal"],
                fontSize=8,
                alignment=TA_CENTER,
                textColor=colors.grey
            )
        )
    )

    document.build(elements)

    buffer.seek(0)

    return buffer
