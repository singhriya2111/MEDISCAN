# MediScan AI

An intelligent medical report analysis and diagnostic assistance platform designed to extract, interpret, and summarize healthcare documents and scans.

---

## Overview

MediScan AI provides automated interpretation of medical documents, clinical reports, and diagnostic scans. By combining an intuitive web interface with computer vision and machine learning models, the platform extracts key biomedical markers, provides plain-language summaries, and helps patients and practitioners quickly interpret complex medical data.

---

## Key Features

- Document and Scan Ingestion: Upload medical records, lab reports, and imaging files in standard formats (PDF, PNG, JPEG).
- Automated Information Extraction: Optical Character Recognition (OCR) and NLP pipelines extract relevant diagnostic metrics, doctor notes, and reference ranges.
- Diagnostic Insights: Rule-based and ML-driven evaluation of test results against standardized reference parameters.
- Structured Reporting: Generates clear, structured summaries highlighting critical findings and abnormal values.
- Comprehensive Documentation: Includes project documentation and academic report materials.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | HTML5, CSS3, JavaScript |
| Backend & AI Engine | Python (Flask / FastAPI, OpenCV, PyTesseract / ML Frameworks) |
| Data Processing | NumPy, Pandas, Pillow |
| Documentation | Structured Project Reports |

---

## Project Structure

```text
MEDISCAN/
├── mediscan_ai-main/         # Primary application source code
│   ├── static/               # Frontend stylesheets, scripts, and media assets
│   ├── templates/            # HTML views and dashboard templates
│   ├── models/               # Trained machine learning and OCR processing models
│   ├── app.py                # Core application server and routing logic
│   └── requirements.txt      # Python backend dependencies
├── report/                   # Detailed academic project reports and documentation
├── .gitignore                # Git untracked file configurations
└── README.md                 # Project documentation
```

---

## Getting Started

### Prerequisites

Ensure the following dependencies are installed on your local environment:

* Python (v3.8 or higher)
* pip (Python package installer)
* Tesseract OCR (if utilizing local OCR extraction)

### Installation and Setup

1. Clone the repository:
```bash
git clone [https://github.com/singhriya2111/MEDISCAN.git](https://github.com/singhriya2111/MEDISCAN.git)
cd MEDISCAN/mediscan_ai-main

```


2. Create and activate a virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate

```


3. Install project dependencies:
```bash
pip install -r requirements.txt

```


4. Launch the application:
```bash
python app.py

```


Access the web interface by navigating to `http://localhost:5000` (or the port specified in the terminal).

---

## Pipeline Architecture

1. Ingestion: The user submits a scanned medical document or report via the web interface.
2. Preprocessing: Noise reduction, binarization, and deskewing applied via computer vision routines.
3. Extraction: Text and numerical values extracted through OCR and layout parsers.
4. Analysis: Extracted parameters are benchmarked against standard reference databases.
5. Presentation: Structured output rendered back to the client dashboard.

---

## Medical Disclaimer

MediScan AI is developed for educational, research, and informational purposes only. It is not intended to serve as a substitute for professional medical advice, clinical diagnosis, or treatment. Always consult a qualified healthcare provider for medical evaluations.

---

