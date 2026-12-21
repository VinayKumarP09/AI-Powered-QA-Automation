# AI-Powered QA Automation

[![QA Automation Pipeline](https://github.com/VinayKumarP09/AI-Powered-QA-Automation/actions/workflows/qa-automation.yml/badge.svg)](https://github.com/VinayKumarP09/AI-Powered-QA-Automation/actions/workflows/qa-automation.yml)

An end-to-end QA automation portfolio project combining **Playwright UI testing, API testing, and AI/LLM response evaluation** using Gemini and DeepEval.

## Project Overview

This project demonstrates traditional test automation alongside AI-powered testing techniques.

### 1. UI Automation
- Playwright with TypeScript
- Page Object Model (POM)
- Login and registration validation
- Product search and cart validation
- HTML test reports

### 2. AI and LLM Testing
- Google Gemini API integration
- Python and Pytest
- DeepEval evaluation framework
- Answer relevancy evaluation
- Answer quality evaluation
- Response content and minimum-detail validation

### 3. CI/CD Integration
- GitHub Actions workflow
- Automated Python test execution
- HTML test report generation
- Report upload as a GitHub Actions artifact

## Technology Stack

| Area | Tools |
|---|---|
| UI Automation | Playwright, TypeScript |
| AI/LLM Testing | Python, Gemini API, DeepEval |
| Test Framework | Pytest |
| Reporting | Playwright HTML Reporter, pytest-html |
| CI/CD | GitHub Actions |
| Version Control | Git, GitHub |

## Project Structure

```text
AI-Powered-QA-Automation/
│
├── ai-testing/
│   ├── gemini_client.py
│   ├── deepeval_client.py
│   ├── test_llm.py
│   └── test_deepeval.py
│
├── pages/
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── ProductsPage.ts
│   └── CartPage.ts
│
├── tests/
│   ├── homepage.spec.ts
│   ├── login.spec.ts
│   ├── register.spec.ts
│   └── products.spec.ts
│
├── reports/
├── .github/
│   └── workflows/
│       └── qa-automation.yml
│
├── playwright.config.ts
├── requirements.txt
├── package.json
├── .env.example
└── README.md
```

## Setup and Execution

### Playwright UI Tests

```bash
npm install
npx playwright install chromium
npx playwright test
```

### Python AI/LLM Tests

Create and activate a virtual environment, then install dependencies:

```bash
python -m venv .venv
pip install -r requirements.txt
```

Configure your Gemini API key in a local `.env` file:

```text
GEMINI_API_KEY=your_api_key_here
```

Run the AI/LLM tests:

```bash
python -m pytest ai-testing/ -v
```

Generate an HTML report:

```bash
python -m pytest ai-testing/ -v --html=reports/ai-test-report.html --self-contained-html
```

## Test Results

The project contains six automated AI/LLM tests covering Gemini response generation, response validation, answer relevancy, and answer quality.

**Latest local execution:**
- 6 passed
- 0 failed
- Execution time: 27.81 seconds

**Latest GitHub Actions execution:**
- 5 passed
- 1 skipped
- 0 failed
- Execution time: 35.68 seconds

The answer quality evaluation was skipped because the Gemini API returned HTTP 503 (temporary service unavailability). The test is automatically handled through exception handling and is not reported as a passed evaluation.

HTML test reports are generated and uploaded as GitHub Actions artifacts.

## CI/CD

GitHub Actions executes the AI/LLM test suite and uploads the generated HTML report as a workflow artifact.

**Note:** Playwright UI execution in GitHub Actions is currently disabled because the target website's Cloudflare protection blocks the CI browser. UI tests can be executed locally.

## Security

- API keys are stored in environment variables.
- `.env` is excluded from Git.
- GitHub Actions uses repository secrets for the Gemini API key.
- Never commit actual API keys or credentials.

## Author

**Vinay Kumar Pedda**

QA Automation Engineer | Playwright | Selenium | API Testing | AI/LLM Testing

GitHub: [VinayKumarP09](https://github.com/VinayKumarP09)
