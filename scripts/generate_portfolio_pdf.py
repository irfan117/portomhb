import os
import sys

# Ensure local workspace reportlab is loaded
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '_pylibs')))

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas
from PIL import Image as PILImage

PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN = 34  # 34 pt margin (~12 mm)
CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN

# Colors
COLOR_DARK = colors.HexColor('#0f172a')       # Slate 900
COLOR_SUBDARK = colors.HexColor('#1e293b')    # Slate 800
COLOR_PRIMARY = colors.HexColor('#0284c7')    # Sky 600 / Electric Cyan
COLOR_SECONDARY = colors.HexColor('#059669')  # Emerald 600
COLOR_MUTED = colors.HexColor('#64748b')      # Slate 500
COLOR_LIGHT_BG = colors.HexColor('#f8fafc')   # Slate 50
COLOR_BORDER = colors.HexColor('#e2e8f0')     # Slate 200
COLOR_ACCENT_BG = colors.HexColor('#f0f9ff')  # Light sky bg
COLOR_EMERALD_BG = colors.HexColor('#ecfdf5')# Light emerald bg

CACHE_DIR = '/tmp/pdf_img_cache'
os.makedirs(CACHE_DIR, exist_ok=True)


class NumberedCanvas(canvas.Canvas):
    """Two-pass canvas to calculate total page count and add running header/footer."""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, total_pages):
        self.saveState()
        
        # Running Top Header (Page 2 onwards)
        if self._pageNumber > 1:
            self.setFont('Helvetica-Bold', 7)
            self.setFillColor(COLOR_MUTED)
            self.drawString(MARGIN, PAGE_HEIGHT - 22, "MUHAMMAD IRFAN — PORTOFOLIO REKAYASA SISTEM & AI")
            self.setFont('Helvetica', 7)
            self.drawRightString(PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 22, "mlrfan.vercel.app · github.com/irfan117")
            self.setStrokeColor(COLOR_BORDER)
            self.setLineWidth(0.6)
            self.line(MARGIN, PAGE_HEIGHT - 26, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 26)

        # Running Footer (All Pages)
        self.setStrokeColor(COLOR_BORDER)
        self.setLineWidth(0.6)
        self.line(MARGIN, 24, PAGE_WIDTH - MARGIN, 24)
        
        self.setFont('Helvetica', 7.5)
        self.setFillColor(COLOR_MUTED)
        self.drawString(MARGIN, 13, "Muhammad Irfan · Backend Developer & AI Enthusiast · m.irfan1q1@gmail.com")
        self.drawRightString(PAGE_WIDTH - MARGIN, 13, f"Halaman {self._pageNumber} dari {total_pages}")
        
        self.restoreState()


def get_optimized_image(path, max_w, max_h):
    """Safely open, downscale and compress image to keep PDF lightweight & sharp."""
    if not os.path.exists(path):
        return None
    try:
        cache_name = os.path.basename(path).replace(' ', '_').replace('.png', '.jpg')
        cached_path = os.path.join(CACHE_DIR, f"opt_{int(max_w)}_{int(max_h)}_{cache_name}")
        
        with PILImage.open(path) as img:
            if img.mode in ('RGBA', 'P'):
                img = img.convert('RGB')
            orig_w, orig_h = img.size
            ratio = min(max_w / orig_w, max_h / orig_h)
            new_w = orig_w * ratio
            new_h = orig_h * ratio
            
            # Target pixel resolution for crisp print/screen (approx 2.5x point size)
            target_px_w = int(new_w * 2.5)
            target_px_h = int(new_h * 2.5)
            img_resized = img.resize((target_px_w, target_px_h), PILImage.Resampling.LANCZOS)
            img_resized.save(cached_path, 'JPEG', quality=88, optimize=True)
            
        return RLImage(cached_path, width=new_w, height=new_h)
    except Exception as e:
        print(f"Error processing image {path}: {e}")
        return None


def create_portfolio_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=MARGIN,
        bottomMargin=32
    )

    # Typography & Styles
    styles = getSampleStyleSheet()
    
    style_name = ParagraphStyle(
        'DocName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=COLOR_DARK
    )
    style_role = ParagraphStyle(
        'DocRole',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=COLOR_PRIMARY
    )
    style_contact = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11.5,
        textColor=COLOR_SUBDARK
    )
    style_h1 = ParagraphStyle(
        'DocH1',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14.5,
        textColor=COLOR_DARK,
        spaceAfter=3
    )
    style_body = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.3,
        leading=11.8,
        textColor=COLOR_SUBDARK
    )
    style_muted = ParagraphStyle(
        'DocMuted',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.5,
        leading=10.5,
        textColor=COLOR_MUTED
    )

    story = []

    # =========================================================================
    # PAGE 1: PROFIL EKSEKUTIF, MATRIKS TEKNOLOGI & FONDASI REKAYASA
    # =========================================================================
    
    hero_img = get_optimized_image('src/assets/hero.png', 82, 82)
    
    header_info = [
        Paragraph("<b>MUHAMMAD IRFAN</b>", style_name),
        Paragraph("Backend Developer & AI Enthusiast <font color='#64748b'>| Bandung, Indonesia</font>", style_role),
        Spacer(1, 4),
        Paragraph(
            "<font color='#0284c7'><b>Email:</b></font> <a href='mailto:m.irfan1q1@gmail.com'><u>m.irfan1q1@gmail.com</u></a> &nbsp;·&nbsp; "
            "<font color='#059669'><b>WhatsApp:</b></font> <a href='https://wa.me/62832115335342'><u>+62 832-1153-35342</u></a> &nbsp;·&nbsp; "
            "<font color='#0284c7'><b>Portofolio:</b></font> <a href='https://mlrfan.vercel.app/'><u>mlrfan.vercel.app</u></a><br/>"
            "<font color='#0f172a'><b>GitHub:</b></font> <a href='https://github.com/irfan117'><u>github.com/irfan117</u></a> &nbsp;·&nbsp; "
            "<font color='#0a66c2'><b>LinkedIn:</b></font> <a href='https://www.linkedin.com/in/m-irfan-b1b415300'><u>linkedin.com/in/m-irfan-b1b415300</u></a>",
            style_contact
        )
    ]

    header_table = Table([[hero_img, header_info]], colWidths=[90, CONTENT_WIDTH - 90])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="100%", thickness=1, color=COLOR_BORDER, spaceBefore=0, spaceAfter=8))

    # Ringkasan Eksekutif Card
    summary_text = (
        "<b>Ringkasan Profesional:</b> Backend Developer dengan pengalaman nyata merancang dan membangun arsitektur sistem "
        "berbasis kecerdasan buatan (Retrieval-Augmented Generation / RAG) hingga aplikasi web skala instansi pemerintah dan edukasi. "
        "Memiliki keunggulan dalam membangun asynchronous REST API berkecepatan tinggi, pemrosesan dokumen otomatis (OCR), "
        "pencarian semantik pada vector database, dan evaluasi trade-off arsitektur teknologi. Berpengalaman memimpin organisasi mahasiswa, "
        "berkolaborasi dalam tim teknis berstandar industri, serta memanfaatkan Agentic AI sebagai akselerator eksekusi rekayasa perangkat lunak."
    )
    summary_table = Table([[Paragraph(summary_text, style_body)]], colWidths=[CONTENT_WIDTH])
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(summary_table)
    story.append(Spacer(1, 10))

    # Matriks Kompetensi Teknis (2 Columns Grid)
    story.append(Paragraph("<b>MATRIKS KOMPETENSI TEKNIS</b>", style_h1))
    
    skill_rows = [
        [
            Paragraph("<b>Backend & API Engineering</b><br/><font color='#64748b'>Python, FastAPI, Node.js (ES Modules), PHP/Laravel, RESTful APIs, Swagger, Async Event Loop, Dependency Injection, Middleware, Rate Limiting.</font>", style_body),
            Paragraph("<b>AI Systems & Applied RAG</b><br/><font color='#64748b'>RAG Pipeline, Google Gemini AI, Google Cloud Platform (GCP), Qdrant Vector DB, EasyOCR, Text Chunking, Semantic Similarity Search, Embeddings.</font>", style_body)
        ],
        [
            Paragraph("<b>Basis Data & Penyimpanan</b><br/><font color='#64748b'>PostgreSQL, Supabase (Row Level Security), MySQL (Relational Modeling & Indexing), MongoDB (Document Store), Redis (In-Memory Caching).</font>", style_body),
            Paragraph("<b>DevOps & Infrastruktur</b><br/><font color='#64748b'>Docker & Containerization, Linux VPS (Server Admin, systemd, SSH, Bash), Git & GitHub Collaboration Workflow, Vercel Serverless CI/CD.</font>", style_body)
        ]
    ]
    skills_table = Table(skill_rows, colWidths=[CONTENT_WIDTH * 0.5 - 4, CONTENT_WIDTH * 0.5 - 4])
    skills_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), COLOR_LIGHT_BG),
        ('BACKGROUND', (1, 0), (1, -1), COLOR_ACCENT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 6.5),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 10))

    # Pendekatan Rekayasa (Engineering Principles)
    story.append(Paragraph("<b>PENDEKATAN REKAYASA & PARADIGMA KERJA</b>", style_h1))
    principles_data = [
        [
            Paragraph("<b>1. Systems Thinking</b><br/><font color='#64748b'>Memahami keterhubungan sistem dari hulu ke hilir: mulai dari kebutuhan bisnis, model data relasional, efisiensi endpoint, hingga keandalan jangka panjang di lingkungan produksi.</font>", style_body),
            Paragraph("<b>2. Practical Pragmatism</b><br/><font color='#64748b'>Memilih teknologi berdasarkan masalah nyata dan evaluasi trade-off terukur (latensi vs biaya infrastruktur), mengutamakan performa, kemudahan pemeliharaan, dan kejelasan kode.</font>", style_body),
            Paragraph("<b>3. AI-Augmented Velocity</b><br/><font color='#64748b'>Memanfaatkan kecerdasan buatan (Agentic AI) sebagai akselerator eksekusi, dengan kendali penuh pada perancangan arsitektur, verifikasi logika, keamanan, dan code review.</font>", style_body),
        ]
    ]
    principles_table = Table(principles_data, colWidths=[CONTENT_WIDTH / 3 - 3, CONTENT_WIDTH / 3 - 3, CONTENT_WIDTH / 3 - 3])
    principles_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 6.5),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    story.append(principles_table)
    story.append(Spacer(1, 10))

    # Pendidikan Formal & Pencapaian Akademik
    story.append(Paragraph("<b>PENDIDIKAN FORMAL & PENCAPAIAN AKADEMIK</b>", style_h1))
    edu_data = [
        [
            Paragraph("<b>Sarjana Komputer (S.Kom) — S1 Teknik Informatika</b><br/>"
                      "<b>Universitas ARS, Bandung</b> · Lulus dengan Predikat Sangat Memuaskan<br/>"
                      "<font color='#64748b'>Fokus Studi: Rekayasa Perangkat Lunak, Sistem Basis Data Relasional, Computer Vision, Algoritma & Struktur Data, Jaringan Komputer.</font>", style_body),
            Paragraph("<font color='#059669'><b>IPK: 3.71 / 4.00</b></font><br/>"
                      "<font color='#0f172a'><b>Sangat Memuaskan</b></font><br/>"
                      "<font color='#64748b'>2022 – 2026</font>", ParagraphStyle('EduRight', parent=style_body, alignment=2))
        ]
    ]
    edu_table = Table(edu_data, colWidths=[CONTENT_WIDTH * 0.72, CONTENT_WIDTH * 0.28])
    edu_table.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_EMERALD_BG),
        ('PADDING', (0, 0), (-1, -1), 7),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    story.append(edu_table)
    story.append(Spacer(1, 10))

    # Target Peran & Arah Karir
    story.append(Paragraph("<b>TARGET PERAN PROFESIONAL (CAREER FOCUS)</b>", style_h1))
    role_boxes = [
        [
            Paragraph("<b>1. Backend Developer</b><br/><font color='#64748b'>Perancangan asynchronous RESTful APIs, arsitektur microservices, optimalisasi query basis data, autentikasi aman, dan integrasi middleware.</font>", style_body),
            Paragraph("<b>2. AI / RAG Engineer</b><br/><font color='#64748b'>Pembangunan pipeline Retrieval-Augmented Generation, vector embedding, OCR extraction, semantic search, dan integrasi model LLM/Gemini.</font>", style_body),
            Paragraph("<b>3. Full-Stack Web Engineer</b><br/><font color='#64748b'>Integrasi end-to-end aplikasi web modern, sinkronisasi state reaktif (React / Svelte / Node.js), dan deployment otomatis CI/CD pada cloud.</font>", style_body),
        ]
    ]
    role_table = Table(role_boxes, colWidths=[CONTENT_WIDTH / 3 - 3, CONTENT_WIDTH / 3 - 3, CONTENT_WIDTH / 3 - 3])
    role_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 6),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    story.append(role_table)

    # End of Page 1
    story.append(PageBreak())

    # =========================================================================
    # PAGE 2: REKAYASA PROYEK UNGGULAN — AI & BACKEND SYSTEMS
    # =========================================================================
    story.append(Spacer(1, 14))
    story.append(Paragraph("<b>STUDI KASUS PROYEK 01: LENTERA — AI RAG CHATBOT BPT KOMDIGI</b>", style_h1))
    
    lentera_img = get_optimized_image('public/galeryporto/kada/IMG-20260416-WA0240.jpg', 155, 110)

    lentera_meta = (
        "<b>Kategori:</b> Artificial Intelligence & Backend Engineering<br/>"
        "<b>Institusi:</b> Balai Pelatihan Talenta Komunikasi dan Digital (BPT Komdigi) & KADA Batch 3<br/>"
        "<b>Peran:</b> Backend Developer & OCR Pipeline Trainee<br/>"
        "<b>Status:</b> <font color='#059669'><b>Aktif / Live Production di </b></font><a href='https://bpt.komdigi.go.id/Home'><u>bpt.komdigi.go.id/Home</u></a><br/>"
        "<b>Repositori:</b> <a href='https://github.com/irfan117/chatbodbptkomdigi'><u>github.com/irfan117/chatbodbptkomdigi</u></a><br/>"
        "<b>Tech Stack:</b> Python, FastAPI, Google Cloud Platform (GCP), Gemini AI, Qdrant, EasyOCR, MongoDB, Redis, Docker, Linux VPS"
    )

    lentera_top_table = Table([[Paragraph(lentera_meta, style_body), lentera_img]], colWidths=[CONTENT_WIDTH - 160, 160])
    lentera_top_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))

    lentera_desc = (
        "<b>Tantangan & Permasalahan:</b> Dokumen regulasi institusi pemerintah berjumlah ribuan lembar dalam format PDF dan scan fisik. "
        "Pencarian manual pasal/aturan membutuhkan waktu berhari-hari, sementara model bahasa generatif biasa rawan memicu halusinasi tanpa rujukan dokumen valid.<br/>"
        "<b>Solusi Rekayasa:</b> Membangun pipeline RAG yang mengekstrak teks scan otomatis via EasyOCR, melakukan text chunking terstruktur, menyimpan representasi vektor di Qdrant, dan menyajikan jawaban faktual berbasis model Gemini AI di lingkungan Google Cloud Platform (GCP).<br/>"
        "<b>Kontribusi Teknis Nyata:</b><br/>"
        "· Merancang dan membangun asynchronous REST API berkecepatan tinggi menggunakan Python dan FastAPI.<br/>"
        "· Membangun pipeline OCR otomatis untuk ekstraksi teks dokumen PDF hasil pemindaian fisik.<br/>"
        "· Mengintegrasikan vector database Qdrant untuk penelusuran kemiripan semantik (semantic similarity search).<br/>"
        "· Menata skema percakapan di MongoDB serta mengimplementasikan layer caching Redis untuk latensi rendah.<br/>"
        "· Melakukan kontainerisasi sistem menggunakan Docker dan deployment pada server VPS Linux publik."
    )

    lentera_card = Table([[lentera_top_table], [Paragraph(lentera_desc, style_body)]], colWidths=[CONTENT_WIDTH])
    lentera_card.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_PRIMARY),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(lentera_card)
    story.append(Spacer(1, 12))

    # Proyek 02: Sistem Identifikasi Ras (CNN)
    story.append(Paragraph("<b>STUDI KASUS PROYEK 02: SISTEM IDENTIFIKASI RAS (3-IN-1 COURSEWORK)</b>", style_h1))
    
    ras_meta = (
        "<b>Kategori:</b> Computer Vision · Deep Learning · Machine Learning<br/>"
        "<b>Kontekstual:</b> Proyek Terpadu Menuntaskan 3 Mata Kuliah Sekaligus (Universitas ARS)<br/>"
        "<b>Repositori:</b> <a href='https://github.com/irfan117/identifikasi-ras'><u>github.com/irfan117/identifikasi-ras</u></a><br/>"
        "<b>Tech Stack:</b> Python, Convolutional Neural Network (CNN), OpenCV, TensorFlow/Keras, NumPy"
    )
    ras_desc = (
        "<b>Inovasi Integrasi 3 Mata Kuliah:</b> Proyek ini dirancang secara strategis untuk sekaligus menuntaskan tugas besar pada 3 mata kuliah inti komputasi: "
        "<b>Computer Vision</b> (ekstraksi fitur & pra-pemrosesan citra dengan OpenCV), "
        "<b>Deep Learning</b> (perancangan arsitektur Convolutional Neural Network / CNN berlapis dengan dropout regularization), "
        "serta <b>Machine Learning</b> (pelatihan model klasifikasi ras, tuning hyperparameter, dan evaluasi akurasi).<br/>"
        "<b>Kontribusi & Hasil Teknis:</b> Mengembangkan pipeline augmentasi citra wajah untuk mengatasi variasi pencahayaan dan pose, "
        "merancang layer konvolusi guna mencegah overfitting, serta mengukur performa klasifikasi model menggunakan confusion matrix."
    )
    ras_table = Table([[Paragraph(ras_meta, style_body)], [Paragraph(ras_desc, style_body)]], colWidths=[CONTENT_WIDTH])
    ras_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(ras_table)
    story.append(Spacer(1, 12))

    # Proyek 03: Alistair Semantic Discovery
    story.append(Paragraph("<b>STUDI KASUS PROYEK 03: ALISTAIR — SEMANTIC DISCOVERY & VECTOR SEARCH</b>", style_h1))
    alistair_meta = (
        "<b>Kategori:</b> AI Recommendation & Semantic Search · <b>Demo Live:</b> <a href='https://alistair-tgqo.vercel.app/explore'><u>alistair-tgqo.vercel.app/explore</u></a><br/>"
        "<b>Tech Stack:</b> React, DaisyUI, Node.js (ES Modules), Qdrant Vector Database, Vercel<br/>"
        "<b>Uraian Teknis:</b> Eksplorasi kurasi dan rekomendasi buku/komik berbasis makna kalimat (natural language query) memanfaatkan pencarian vektor semantik Qdrant alih-alih pencocokan kata kunci konvensional."
    )
    alistair_table = Table([[Paragraph(alistair_meta, style_body)]], colWidths=[CONTENT_WIDTH])
    alistair_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_ACCENT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(alistair_table)

    # End of Page 2
    story.append(PageBreak())

    # =========================================================================
    # PAGE 3: FULL-STACK WEB, INSTANSI PEMERINTAHAN & EDUKASI
    # =========================================================================
    story.append(Spacer(1, 14))
    story.append(Paragraph("<b>STUDI KASUS PROYEK 04: LOUIS — LEARNING MANAGEMENT SYSTEM (LMS)</b>", style_h1))

    smam_img = get_optimized_image('public/galeryporto/smam cililin/IMG_20251029_093715_199.jpg', 155, 105)

    smam_meta = (
        "<b>Kategori:</b> Full-Stack Web Application & Educational Technology<br/>"
        "<b>Mitra Sekolah:</b> SMA Muslimin Cililin, Kabupaten Bandung Barat<br/>"
        "<b>Peran:</b> Web Developer & Asisten Pengajar Informatika<br/>"
        "<b>Repositori:</b> <a href='https://github.com/mirfan1q1-lgtm/louis'><u>github.com/mirfan1q1-lgtm/louis</u></a><br/>"
        "<b>Tech Stack:</b> Web Architecture, Database Management, Educational System"
    )
    smam_top_table = Table([[Paragraph(smam_meta, style_body), smam_img]], colWidths=[CONTENT_WIDTH - 160, 160])
    smam_top_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))

    smam_desc = (
        "<b>Tantangan & Implementasi:</b> Sekolah membutuhkan platform pembelajaran digital terpusat untuk mendistribusikan modul ajar, "
        "mengumpulkan tugas, mencatat kehadiran, dan merekapitulasi penilaian murid secara terstruktur tanpa tercecer di grup pesan chat.<br/>"
        "<b>Dampak & Kontribusi:</b> Mengembangkan arsitektur web LMS 'Louis', menyusun modul penugasan guru, dan terjun langsung ke laboratorium "
        "komputer mendampingi guru serta mengajar siswa mendalami logika komputasi dan teknologi informasi."
    )
    smam_card = Table([[smam_top_table], [Paragraph(smam_desc, style_body)]], colWidths=[CONTENT_WIDTH])
    smam_card.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_PRIMARY),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(smam_card)
    story.append(Spacer(1, 12))

    # Proyek 05: Sekda Jabar
    story.append(Paragraph("<b>STUDI KASUS PROYEK 05: SISTEM ARSIP & DATA PEGAWAI MASJID (SETDA JABAR)</b>", style_h1))
    
    sekda_img = get_optimized_image('public/galeryporto/sekda jabar atau gedung sate/IMG_20250624_152934_587.jpg', 155, 100)

    sekda_meta = (
        "<b>Kategori:</b> Government Information System · Magang Kerja Praktik<br/>"
        "<b>Institusi:</b> Biro Kesejahteraan Rakyat, Setda Provinsi Jawa Barat (Gedung Sate)<br/>"
        "<b>Periode:</b> Maret 2025 – Juni 2025 · <b>Peran:</b> Web Developer Magang<br/>"
        "<b>Tech Stack:</b> PHP, Laravel Framework, MySQL, Bootstrap, Blade Templating"
    )
    sekda_top_table = Table([[Paragraph(sekda_meta, style_body), sekda_img]], colWidths=[CONTENT_WIDTH - 160, 160])
    sekda_top_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))

    sekda_desc = (
        "<b>Ruang Lingkup Pekerjaan:</b> Mengembangkan dan memelihara aplikasi web penatausahaan arsip surat dinas serta manajemen data pegawai masjid "
        "di lingkungan birokrasi Gedung Sate. Merancang skema basis data relasional MySQL ternormalisasi dan membangun fitur CRUD terintegrasi "
        "untuk memastikan alur penelusuran dokumen birokrasi berjalan cepat, transparan, dan minim kesalahan pencatatan staf administrasi."
    )
    sekda_card = Table([[sekda_top_table], [Paragraph(sekda_desc, style_body)]], colWidths=[CONTENT_WIDTH])
    sekda_card.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(sekda_card)
    story.append(Spacer(1, 12))

    # Proyek 06 & 07: OrbFood & Web Absensi PSA
    story.append(Paragraph("<b>PRODUK WEB FULL-STACK AKTIF LAINNYA</b>", style_h1))
    other_projects = [
        [
            Paragraph("<b>OrbFood — Platform Kuliner Cepat (Live)</b><br/>"
                      "· <b>Website Live:</b> <a href='https://www.orbfood.my.id/'><u>orbfood.my.id</u></a> &nbsp;·&nbsp; <b>Repo:</b> <a href='https://github.com/orbefood3/orbfood'><u>github.com/orbefood3/orbfood</u></a><br/>"
                      "· <b>Tech Stack:</b> Svelte, Supabase, Cloudinary CDN, Tailwind CSS, Vercel.<br/>"
                      "· <b>Fokus:</b> Optimasi rendering antarmuka ringan berbasis compiler Svelte serta pipeline kompresi media real-time melalui CDN Cloudinary.", style_body),
            Paragraph("<b>Web Absensi PSA — Sistem Presensi (Live)</b><br/>"
                      "· <b>Demo Live:</b> <a href='https://absensi-psa-krq1.vercel.app/'><u>absensi-psa-krq1.vercel.app</u></a><br/>"
                      "· <b>Tech Stack:</b> React, Node.js, REST API, Tailwind CSS, Vercel.<br/>"
                      "· <b>Fokus:</b> Aplikasi presensi kehadiran karyawan secara real-time dengan antarmuka mobile-friendly, pencatatan waktu kehadiran akurat, dan deployment otomatis CI/CD.", style_body)
        ]
    ]
    other_table = Table(other_projects, colWidths=[CONTENT_WIDTH * 0.5 - 4, CONTENT_WIDTH * 0.5 - 4])
    other_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 6.5),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    story.append(other_table)

    # End of Page 3
    story.append(PageBreak())

    # =========================================================================
    # PAGE 4: SERTIFIKASI RESMI NEGARA & REKAM JEJAK KEPEMIMPINAN
    # =========================================================================
    story.append(Spacer(1, 14))
    story.append(Paragraph("<b>KREDENSIAL & SERTIFIKASI PROFESIONAL RESMI</b>", style_h1))

    cert_bnsp = get_optimized_image('public/sertif/sertifikat-bnsp-web-developer.png', 110, 80)
    cert_komdigi = get_optimized_image('public/sertif/sertifikat-komdigi-backend.png', 110, 80)
    cert_kada = get_optimized_image('public/sertif/sertifikat-kada-completion.png', 110, 80)
    cert_google = get_optimized_image('public/sertif/sertifikat-google-vibe-coding.png', 110, 80)

    cert_rows = [
        [
            cert_bnsp,
            Paragraph("<b>Sertifikat Kompetensi BNSP — Web Developer</b><br/>"
                      "<b>Penerbit:</b> Badan Nasional Sertifikasi Profesi (BNSP) & LSP IDTI<br/>"
                      "<b>Nomor Registrasi:</b> No. Reg. TIK.2609.000043.2026<br/>"
                      "<b>Nomor Sertifikat:</b> No. 62090 2513 0 0000091 2026<br/>"
                      "<font color='#64748b'>Memenuhi 22 unit kompetensi Standar Kompetensi Kerja Nasional Indonesia (SKKNI) mencakup arsitektur web, SQL, keamanan, dan deployment.</font>", style_body)
        ],
        [
            cert_komdigi,
            Paragraph("<b>Sertifikat Penghargaan Backend Developer BPT Komdigi</b><br/>"
                      "<b>Penerbit:</b> Balai Pelatihan Talenta Komunikasi dan Digital, Komdigi RI<br/>"
                      "<b>Nomor Resmi:</b> 755/BPT.32/DL.01.01/07/2026<br/>"
                      "<font color='#059669'><b>Validasi:</b> Ditandatangani elektronik Balai Besar Sertifikasi Elektronik (BSrE BSSN)</font><br/>"
                      "<font color='#64748b'>Penghargaan atas kontribusi sebagai Backend Developer Chatbot BPT Komdigi (LENTERA) melalui program KADA Batch 3.</font>", style_body)
        ],
        [
            cert_kada,
            Paragraph("<b>Certificate of Completion KADA Phase 3 (250 Jam Pelatihan)</b><br/>"
                      "<b>Penerbit:</b> Korea-ASEAN Digital Academy, NIPA, ASEAN, & Elice Inc.<br/>"
                      "<b>ID Kredensial:</b> KADA-B3-2026-51 (Issued: April 17, 2026)<br/>"
                      "<font color='#64748b'>Penyelesaian 250 jam kurikulum intensif rekayasa software terapan, backend FastAPI, cloud architecture, dan model AI RAG terapan.</font>", style_body)
        ],
        [
            cert_google,
            Paragraph("<b>Google Developer Groups — #JuaraVibeCoding Completion</b><br/>"
                      "<b>Penerbit:</b> Google Developer Groups (GDG) · Issued: May 2026<br/>"
                      "<b>Verifikasi ID:</b> JVC2605-YVCS-MMSY &nbsp;·&nbsp; <a href='https://goo.gle/jvc-cert-verifier'><u>goo.gle/jvc-cert-verifier</u></a><br/>"
                      "<font color='#64748b'>Sertifikasi keikutsertaan Vibe Coding Study Jam dalam rekayasa solusi kreatif teknologi Google.</font>", style_body)
        ]
    ]

    cert_table = Table(cert_rows, colWidths=[118, CONTENT_WIDTH - 118])
    cert_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 5),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    story.append(cert_table)
    story.append(Spacer(1, 10))

    # Rekam Jejak Kepemimpinan Organisasi
    story.append(Paragraph("<b>REKAM JEJAK KEPEMIMPINAN & ORGANISASI</b>", style_h1))
    
    fk_img = get_optimized_image('public/galeryporto/fastabiqulkhairat/PELANTIKAN_ORMAWA_2025-420.jpg', 155, 95)

    fk_meta = (
        "<b>Ketua Umum (sebelumnya Humas & Wakil Ketua) — UKM Fastabiqul Khairat Universitas ARS</b><br/>"
        "<b>Periode:</b> 2024 – 2025 · <b>Lokasi:</b> Bandung, Jawa Barat<br/>"
        "<b>Perjalanan Kepengurusan & Tanggung Jawab:</b><br/>"
        "· <b>Humas:</b> Berperan aktif menjalin komunikasi eksternal kampus, menyerap aspirasi mahasiswa, dan membangun relasi.<br/>"
        "· <b>Wakil Ketua:</b> Dipercaya mengawal tata kelola internal organisasi, koordinasi antar-divisi, dan sinkronisasi kerja.<br/>"
        "· <b>Ketua Umum:</b> Memimpin organisasi mahasiswa dengan prinsip empati, keteladanan kontribusi nyata, dan musyawarah."
    )
    fk_table_top = Table([[Paragraph(fk_meta, style_body), fk_img]], colWidths=[CONTENT_WIDTH - 160, 160])
    fk_table_top.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))

    fk_card = Table([[fk_table_top]], colWidths=[CONTENT_WIDTH])
    fk_card.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_LIGHT_BG),
        ('BOX', (0, 0), (-1, -1), 1, COLOR_BORDER),
        ('PADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(fk_card)
    story.append(Spacer(1, 8))

    # Statement Penutup
    closing_text = (
        "<font color='#64748b'><b>Still learning. Still building.</b> Seluruh informasi, tautan repositori kode, "
        "dan dokumen kredensial dalam dokumen portofolio ini dapat diverifikasi secara publik melalui portal </font>"
        "<a href='https://mlrfan.vercel.app/'><u>mlrfan.vercel.app</u></a><font color='#64748b'> dan akun GitHub resmi </font>"
        "<a href='https://github.com/irfan117'><u>github.com/irfan117</u></a>."
    )
    story.append(Paragraph(closing_text, style_muted))

    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Portfolio PDF successfully generated at: {output_path}")

if __name__ == '__main__':
    output_pdf = 'public/PORTFOLIO_MUHAMMAD_IRFAN.pdf'
    create_portfolio_pdf(output_pdf)
