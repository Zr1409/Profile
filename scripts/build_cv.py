"""Builds the CV from one content source.

Writes scripts/cv.html (rendered to public/files/CV_TRAN_VAN_DU.pdf by render.cjs)
and public/files/CV_TRAN_VAN_DU.docx.

    pip install python-docx
    python scripts/build_cv.py
    node scripts/render.cjs
"""
from html import escape
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm

ROOT = Path(__file__).resolve().parents[1]

CV = {
    'name': 'TRAN VAN DU',
    'headline': 'Fullstack Developer — Java Spring Boot & React',
    'contact': [
        ('Thu Duc, Ho Chi Minh City', None),
        ('tranvandu1409@gmail.com', 'mailto:tranvandu1409@gmail.com'),
        ('(+84) 358 768 117', 'tel:+84358768117'),
        ('tranvandu.cv', 'https://tranvandu.cv'),
        ('github.com/Zr1409', 'https://github.com/Zr1409'),
        ('linkedin.com/in/tranvandu291097', 'https://www.linkedin.com/in/tranvandu291097/'),
    ],
    'summary': (
        'Fullstack Developer focused on Java Spring Boot and React. Built secured REST APIs with Spring Security, '
        'JPA/Hibernate and MySQL/SQL Server through two internships and team projects, leading two-person teams on '
        'database and UI design. Studying Software Development at HCMUTE (GPA 3.63). Seeking a Fresher or Junior '
        'Fullstack, Java Backend or React Developer role.'
    ),
    'skills': [
        ('Backend', 'Java, Spring Boot, Spring MVC, Spring Security, Spring Data JPA / Hibernate, RESTful API, JWT Authentication, OAuth2'),
        ('Frontend', 'ReactJS, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Responsive Web Design, AngularJS, Bootstrap'),
        ('Database', 'MySQL, SQL Server, SQL, Database Design, ERD'),
        ('Testing', 'JUnit, Mockito, Postman (API testing)'),
        ('Tools', 'Git / GitHub, GitLab, Maven, Docker, IntelliJ IDEA, VS Code, Vercel'),
    ],
    'projects': [
        {
            'title': 'DuLand — Brand Identity & Frontend', 'meta': 'Solo project', 'period': '12/2026',
            'links': [('Live: duland.tranvandu.cv', 'https://duland.tranvandu.cv'), ('GitHub: github.com/Zr1409/DuLand', 'https://github.com/Zr1409/DuLand')],
            'bullets': [
                'Designed the DuLand Residences identity (logo, wordmark, navy/champagne palette) and produced six SVG logo variants, then rebranded an existing multi-page real-estate site end to end.',
                'Built an SVG loading animation that draws the logo from custom path data, with all brand rules isolated in one CSS layer.',
                'Branded a third-party 360° tour iframe with a breakpoint-tuned CSS overlay and delayed it until its loader finished.',
                'Added a PWA web manifest and favicon/app-icon set with cache-busting, and deployed to Vercel on a custom subdomain.',
            ],
            'tech': 'HTML5, CSS3, JavaScript, SVG, PWA, Git, Vercel',
        },
        {
            'title': 'TalentHub — Freelancer Platform', 'meta': 'Team Leader · 2-person team', 'period': '03/2025 – 06/2025',
            'links': [('GitHub: github.com/Zr1409/TalentHub_Freelancer_Platform', 'https://github.com/Zr1409/TalentHub_Freelancer_Platform')],
            'bullets': [
                'Led a two-person team building a two-sided hiring platform for freelancers and employers with React and Spring Boot.',
                'Implemented registration with encrypted passwords, role-based access and two-factor authentication using Spring Security.',
                'Designed the MySQL schema and JPA/Hibernate mappings for profiles, jobs, applications and transactions.',
                'Built job search by skills, category, salary and location, plus application management, messaging and online interviews.',
            ],
            'tech': 'Java, Spring Boot, Spring Security, JPA/Hibernate, React, Bootstrap, MySQL, Maven',
        },
        {
            'title': 'BookNest — Online Bookstore', 'meta': 'Team Leader · 2-person team', 'period': '12/2024 – 02/2025',
            'links': [('GitHub: github.com/Zr1409/Project_BookNest', 'https://github.com/Zr1409/Project_BookNest')],
            'bullets': [
                'Led a two-person team delivering search, cart, checkout, online payment and order confirmation emails.',
                'Integrated the GHN API for shipping fees and delivery tracking, and the Gemini API for a product guidance chatbot.',
                'Designed the SQL Server database and built admin features for revenue statistics, returns and e-wallet refunds.',
            ],
            'tech': 'Java, Spring Boot, Spring Security, JPA/Hibernate, AngularJS, SQL Server, Docker, GHN API, Gemini API',
        },
    ],
    'education': [
        ('Ho Chi Minh City University of Technology and Education (HCMUTE)', '12/2022 – Present', 'Software Development · GPA 3.63'),
        ('Ho Chi Minh City University of Technology (HCMUT)', '10/2015 – 10/2019', 'Aeronautical Engineering'),
    ],
    'experience': [
        {
            'title': 'Backend Developer (Intern & Fresher)', 'org': 'HCMUTE', 'period': '06/2025 – 10/2025',
            'bullets': [
                'Built REST APIs with Java and Spring (CRUD, services, controllers) and persisted data with Spring Data JPA/Hibernate.',
                'Implemented login, role-based access and session handling with Spring Security.',
                'Integrated APIs with the Angular frontend team; wrote JUnit/Mockito tests and verified endpoints in Postman.',
            ],
        },
        {
            'title': 'Fullstack Developer Intern', 'org': 'SCS Company', 'period': '10/2024 – 02/2025',
            'bullets': [
                'Developed AngularJS frontend features and Java backend APIs connected to SQL Server through Hibernate/JPA.',
                'Built reusable UI components and backend services, and debugged application defects.',
            ],
        },
    ],
    'certifications': 'HackerRank: Java (Basic), Problem Solving (Basic), REST API (Intermediate), SQL (Intermediate), SQL (Advanced)',
}

ORDER = ['summary', 'skills', 'projects', 'experience', 'education', 'certifications']
TITLES = {'summary': 'Professional Summary', 'skills': 'Technical Skills', 'projects': 'Projects',
          'experience': 'Work Experience', 'education': 'Education', 'certifications': 'Certifications'}


def build_html() -> str:
    e = escape
    out = []
    contact = ' <span class="sep">|</span> '.join(
        f'<a href="{e(u)}">{e(t)}</a>' if u else e(t) for t, u in CV['contact'])
    out.append(f'<header><h1>{e(CV["name"])}</h1><p class="headline">{e(CV["headline"])}</p><p class="contact">{contact}</p></header>')
    for key in ORDER:
        out.append(f'<section><h2>{TITLES[key]}</h2>')
        if key == 'summary':
            out.append(f'<p>{e(CV["summary"])}</p>')
        elif key == 'skills':
            out.append('<ul class="skills">' + ''.join(f'<li><strong>{e(k)}:</strong> {e(v)}</li>' for k, v in CV['skills']) + '</ul>')
        elif key == 'projects':
            for p in CV['projects']:
                links = ' <span class="sep">|</span> '.join(f'<a href="{e(u)}">{e(t)}</a>' for t, u in p['links'])
                out.append(f'<div class="entry"><div class="row"><h3>{e(p["title"])}</h3><span class="date">{e(p["period"])}</span></div>'
                           f'<p class="meta">{e(p["meta"])} <span class="sep">|</span> {links}</p>')
                if p.get('note'):
                    out.append(f'<p class="note">{e(p["note"])}</p>')
                out.append('<ul>' + ''.join(f'<li>{e(b)}</li>' for b in p['bullets']) + '</ul>')
                out.append(f'<p class="tech"><strong>Technologies:</strong> {e(p["tech"])}</p></div>')
        elif key == 'experience':
            for x in CV['experience']:
                out.append(f'<div class="entry"><div class="row"><h3>{e(x["title"])} — {e(x["org"])}</h3><span class="date">{e(x["period"])}</span></div>'
                           '<ul>' + ''.join(f'<li>{e(b)}</li>' for b in x['bullets']) + '</ul></div>')
        elif key == 'education':
            for school, period, detail in CV['education']:
                out.append(f'<div class="entry"><div class="row"><h3>{e(school)}</h3><span class="date">{e(period)}</span></div><p class="meta">{e(detail)}</p></div>')
        elif key == 'certifications':
            out.append(f'<p>{e(CV["certifications"])}</p>')
        out.append('</section>')
    body = '\n'.join(out)
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Tran Van Du — Fullstack Developer CV</title>
<meta name="author" content="Tran Van Du"><meta name="description" content="CV of Tran Van Du, Fullstack Developer (Java Spring Boot and React)">
<style>
@font-face{{font-family:Poppins;src:url(../public/fonts/poppins-latin-400.woff2) format('woff2');font-weight:400}}
@font-face{{font-family:Poppins;src:url(../public/fonts/poppins-latin-600.woff2) format('woff2');font-weight:600 700}}
@page{{size:A4;margin:13mm 15mm 13mm}}
*{{box-sizing:border-box}}
body{{margin:0;font:9.4pt/1.42 Poppins,Arial,sans-serif;color:#1f2724}}
a{{color:inherit;text-decoration:none}}
header{{border-bottom:1.5pt solid #405e50;padding-bottom:7pt;margin-bottom:8pt}}
h1{{font-size:22pt;line-height:1.1;margin:0;letter-spacing:.02em;font-weight:700}}
.headline{{margin:3pt 0 4pt;font-size:11pt;font-weight:600;color:#405e50}}
.contact{{margin:0;font-size:8.6pt;color:#3d4843}}
.sep{{color:#9aa69e;padding:0 2pt}}
h2{{font-size:10pt;text-transform:uppercase;letter-spacing:.08em;color:#405e50;margin:10pt 0 4pt;padding-bottom:2pt;border-bottom:.6pt solid #cfd7cf;font-weight:600}}
h3{{font-size:9.8pt;margin:0;font-weight:600}}
p{{margin:0 0 3pt}}
ul{{margin:2pt 0 3pt;padding-left:13pt}} li{{margin:0 0 1.5pt}}
.skills{{list-style:none;padding:0}}
.entry{{margin:0 0 6pt;break-inside:avoid}}
.row{{display:flex;justify-content:space-between;align-items:baseline;gap:10pt}}
.date{{font-size:8.8pt;color:#3d4843;white-space:nowrap}}
.meta{{font-size:8.6pt;color:#3d4843}}
.note{{font-size:8.4pt;color:#56615b;font-style:italic}}
.tech{{font-size:8.6pt}}
</style></head><body>
{body}
</body></html>
'''


def add_bottom_border(paragraph, color='405E50', size=8):
    p_pr = paragraph._p.get_or_add_pPr()
    borders = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    for k, v in (('w:val', 'single'), ('w:sz', str(size)), ('w:space', '1'), ('w:color', color)):
        bottom.set(qn(k), v)
    borders.append(bottom)
    p_pr.append(borders)


def add_link(paragraph, text, url):
    rel = paragraph.part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink', is_external=True)
    link = OxmlElement('w:hyperlink')
    link.set(qn('r:id'), rel)
    run = OxmlElement('w:r')
    t = OxmlElement('w:t')
    t.text = text
    t.set(qn('xml:space'), 'preserve')
    run.append(t)
    link.append(run)
    paragraph._p.append(link)


def build_docx(path: Path):
    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21.0)
    sec.top_margin = sec.bottom_margin = Cm(1.4)
    sec.left_margin = sec.right_margin = Cm(1.6)
    normal = doc.styles['Normal']
    normal.font.name, normal.font.size = 'Calibri', Pt(10)
    normal.paragraph_format.space_after = Pt(2)
    green = RGBColor(0x40, 0x5E, 0x50)
    doc.core_properties.author = 'Tran Van Du'
    doc.core_properties.title = 'Tran Van Du — Fullstack Developer CV'

    def para(text='', bold=False, size=None, color=None, italic=False, after=2):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(after)
        if text:
            r = p.add_run(text)
            r.bold, r.italic = bold, italic
            if size: r.font.size = Pt(size)
            if color: r.font.color.rgb = color
        return p

    def heading(text):
        p = para(text.upper(), bold=True, size=10.5, color=green, after=3)
        p.paragraph_format.space_before = Pt(8)
        add_bottom_border(p, 'CFD7CF', 4)

    def entry_title(title, period):
        p = para(after=0)
        p.paragraph_format.tab_stops.add_tab_stop(Cm(17.8), alignment=2)
        r = p.add_run(title); r.bold = True
        p.add_run('\t' + period)
        return p

    def bullets(items):
        for b in items:
            p = doc.add_paragraph(b, style='List Bullet')
            p.paragraph_format.space_after = Pt(1)

    para(CV['name'], bold=True, size=22, after=0)
    para(CV['headline'], bold=True, size=12, color=green, after=2)
    p = para(after=4)
    for i, (t, u) in enumerate(CV['contact']):
        if i: p.add_run('  |  ')
        if u and not u.startswith('tel:'):
            add_link(p, t, u)
        else:
            p.add_run(t)
    add_bottom_border(p)

    for key in ORDER:
        heading(TITLES[key])
        if key == 'summary':
            para(CV['summary'])
        elif key == 'skills':
            for k, v in CV['skills']:
                p = para(after=1); r = p.add_run(k + ': '); r.bold = True; p.add_run(v)
        elif key == 'projects':
            for pr in CV['projects']:
                entry_title(pr['title'], pr['period'])
                p = para(after=1); p.add_run(pr['meta'] + '  |  ')
                for i, (t, u) in enumerate(pr['links']):
                    if i: p.add_run('  |  ')
                    add_link(p, t, u)
                if pr.get('note'):
                    para(pr['note'], italic=True, size=9, after=1)
                bullets(pr['bullets'])
                p = para(after=5); r = p.add_run('Technologies: '); r.bold = True; p.add_run(pr['tech'])
        elif key == 'experience':
            for x in CV['experience']:
                entry_title(f"{x['title']} — {x['org']}", x['period'])
                bullets(x['bullets'])
        elif key == 'education':
            for school, period, detail in CV['education']:
                entry_title(school, period)
                para(detail, after=4)
        elif key == 'certifications':
            para(CV['certifications'])
    doc.save(path)


if __name__ == '__main__':
    (ROOT / 'scripts' / 'cv.html').write_text(build_html(), encoding='utf-8')
    out = ROOT / 'public' / 'files'
    build_docx(out / 'CV_TRAN_VAN_DU.docx')
    print('Wrote scripts/cv.html and public/files/CV_TRAN_VAN_DU.docx')
