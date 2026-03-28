from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


OUTPUT_FILE = Path(__file__).with_name("Divya_Kusalkar_BE_Computer_Engineering_Invoice_Generation_System_Report.pdf")
PROJECT_LINK = "https://github.com/divyakusalkar/invoice-generation-system"


def bullet_text(items):
    return "<br/>".join(f"&#8226; {item}" for item in items)


def build_report() -> None:
    doc = SimpleDocTemplate(
        str(OUTPUT_FILE),
        pagesize=A4,
        rightMargin=48,
        leftMargin=48,
        topMargin=54,
        bottomMargin=48,
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "ReportTitle",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=22,
        leading=26,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#0f172a"),
        spaceAfter=12,
    )
    subtitle_style = ParagraphStyle(
        "ReportSubtitle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=11,
        leading=14,
        alignment=TA_CENTER,
        textColor=colors.HexColor("#475569"),
        spaceAfter=18,
    )
    section_style = ParagraphStyle(
        "SectionHeading",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=14,
        leading=18,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=10,
        spaceAfter=8,
    )
    body_style = ParagraphStyle(
        "BodyTextCustom",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=10.5,
        leading=15,
        textColor=colors.HexColor("#111827"),
        spaceAfter=6,
    )
    body_link_style = ParagraphStyle(
        "BodyLink",
        parent=body_style,
        textColor=colors.HexColor("#1d4ed8"),
    )

    story = [
        Paragraph("Invoice Generation System", title_style),
        Paragraph("Documentation Report", subtitle_style),
        Paragraph("Prepared for: Divya Kusalkar", subtitle_style),
        Paragraph("Program: BE Computer Engineering", subtitle_style),
        Paragraph("Date: March 28, 2026", subtitle_style),
        Spacer(1, 0.18 * inch),
        Paragraph("Project Overview", section_style),
        Paragraph(
            "The Invoice Generation System is a full-stack web application designed to generate GST-compliant invoices from estimates, reduce manual work, and automate PDF and email delivery.",
            body_style,
        ),
        Paragraph("GitHub Project Link", section_style),
        Paragraph(f'<link href="{PROJECT_LINK}">{PROJECT_LINK}</link>', body_link_style),
        Paragraph("Technology Stack", section_style),
    ]

    tech_data = [
        [Paragraph("Frontend", body_style), Paragraph("React 18, Vite, Tailwind CSS, React Router, Axios", body_style)],
        [Paragraph("Backend", body_style), Paragraph("Spring Boot 3.5, JPA/Hibernate, Spring Mail", body_style)],
        [Paragraph("Database", body_style), Paragraph("MySQL 8.0", body_style)],
        [Paragraph("Documents", body_style), Paragraph("iText PDF for invoice generation", body_style)],
    ]
    tech_table = Table(tech_data, colWidths=[1.25 * inch, 4.95 * inch])
    tech_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
                ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#94a3b8")),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#cbd5e1")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    story.extend([tech_table, Paragraph("Key Features", section_style)])

    feature_paragraphs = [
        "Automatic invoice generation from estimates",
        "Unique invoice numbering in the format INV-YYYY-MM-{sequence}",
        "Server-side PDF generation and download",
        "Email delivery of invoices",
        "Search, edit, and delete invoice workflows",
        "GST-compliant invoice structure with responsive UI",
    ]
    story.append(Paragraph(bullet_text(feature_paragraphs), body_style))
    story.append(Paragraph("Implementation Highlights", section_style))
    story.append(
        Paragraph(
            bullet_text(
                [
                    "Clean MVC separation in the Spring Boot backend",
                    "Reusable React components for dashboards, dialogs, and toasts",
                    "REST APIs for estimates and invoices",
                    "Local PDF generation that supports download and email attachment flows",
                ]
            ),
            body_style,
        )
    )
    story.append(Paragraph("Project Outcome", section_style))
    story.append(
        Paragraph(
            "The system provides an end-to-end invoice workflow that starts from estimate data and ends with a downloadable PDF and optional email delivery, making it suitable for internal business operations and academic demonstration.",
            body_style,
        )
    )

    doc.build(story)


if __name__ == "__main__":
    build_report()