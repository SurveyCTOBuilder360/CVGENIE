# export_service.py
from docx import Document
from io import BytesIO
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


def generate_docx(resume_json: dict) -> bytes:
    doc = Document()
    # Basic info
    name = resume_json.get('name', '')
    contact = resume_json.get('email', '') + ' | ' + resume_json.get('phone', '')

    doc.add_heading(name, level=0)
    doc.add_paragraph(contact)

    # Education
    educations = resume_json.get('education', [])
    if educations:
        doc.add_heading('Education', level=1)
        for e in educations:
            deg = e.get('degree', '')
            school = e.get('school', '')
            year = e.get('year', '')
            doc.add_paragraph(f"{deg} — {school} ({year})")

    # Skills
    skills = resume_json.get('skills', [])
    if skills:
        doc.add_heading('Skills', level=1)
        doc.add_paragraph(', '.join(skills))

    # Experience
    experiences = resume_json.get('experience', [])
    if experiences:
        doc.add_heading('Experience', level=1)
        for ex in experiences:
            title = ex.get('title', '')
            company = ex.get('company', '')
            years = ex.get('years', '')
            desc = ex.get('description', '')
            p = doc.add_paragraph()
            p.add_run(f"{title} — {company} ({years})").bold = True
            if desc:
                doc.add_paragraph(desc)

    # Save and return as bytes
    bio = BytesIO()
    doc.save(bio)
    bio.seek(0)
    return bio.read()


def generate_pdf(resume_json: dict) -> bytes:
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=A4)
    width, height = A4
    y = height - 50

    # Header
    c.setFont('Helvetica-Bold', 20)
    c.drawString(50, y, resume_json.get('name', ''))
    y -= 25

    c.setFont('Helvetica', 10)
    contact = resume_json.get('email', '') + ' | ' + resume_json.get('phone', '')
    c.drawString(50, y, contact)
    y -= 30

    # Education
    educations = resume_json.get('education', [])
    if educations:
        c.setFont('Helvetica-Bold', 12)
        c.drawString(50, y, 'Education')
        y -= 18
        c.setFont('Helvetica', 10)
        for e in educations:
            line = f"{e.get('degree','')} — {e.get('school','')} ({e.get('year','')})"
            c.drawString(60, y, line)
            y -= 14

    # Skills
    skills = resume_json.get('skills', [])
    if skills:
        y -= 8
        c.setFont('Helvetica-Bold', 12)
        c.drawString(50, y, 'Skills')
        y -= 18
        c.setFont('Helvetica', 10)
        c.drawString(60, y, ', '.join(skills))
        y -= 20

    # Experience
    experiences = resume_json.get('experience', [])
    if experiences:
        c.setFont('Helvetica-Bold', 12)
        c.drawString(50, y, 'Experience')
        y -= 18
        c.setFont('Helvetica', 10)
        for ex in experiences:
            title = f"{ex.get('title','')} — {ex.get('company','')} ({ex.get('years','')})"
            c.drawString(60, y, title)
            y -= 14
            desc = ex.get('description','')
            if desc:
                # simple text wrapping
                textobject = c.beginText(60, y)
                textobject.textLines(desc)
                c.drawText(textobject)
                y -= 14 * (1 + desc.count('\n'))
            y -= 6

    c.showPage()
    c.save()
    buffer.seek(0)
    return buffer.read()