
## Project Architecture

```mermaid
flowchart TD
    A[GitHub Repository] --> B[GitHub Actions CI/CD]

    B --> C[Playwright UI Automation]
    B --> D[Playwright API Automation]
    B --> E[Python Pytest AI Testing]

    C --> F[Practice Software Testing Website]
    D --> G[Practice Software Testing API]

    E --> H[Gemini API]
    H --> I[LLM Response]
    I --> J[DeepEval Evaluation]

    J --> K[Answer Relevancy]
    J --> L[Answer Quality]

    C --> M[Test Reports]
    D --> M
    J --> M

    M --> N[HTML Reports and CI Artifacts]
```

## Project Structure

```text
AI-Powered-QA-Automation/
│
├── ai-testing/
│   ├── __init__.py
│   ├── gemini_client.py
│   ├── deepeval_client.py
│   ├── test_llm.py
│   ├── test_deepeval.py
│   └── test_gemini_client_unit.py
│
├── pages/
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── ProductsPage.ts
│   └── CartPage.ts
│
├── tests/
│   ├── api.spec.ts
│   ├── homepage.spec.ts
│   ├── login.spec.ts
│   ├── register.spec.ts
│   └── products.spec.ts
│
├── .github/
│   └── workflows/
│       └── qa-automation.yml
│
├── playwright.config.ts
├── tsconfig.json
├── requirements.txt
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
└── README.md
```

## Setup and Execution

### Playwright UI and API Tests

Install Node.js dependencies and Playwright Chromium:

```bash
npm install
npx playwright install chromium
```

Run all Playwright tests:

```bash
npx playwright test
```

Run API tests separately:

```bash
npx playwright test tests/api.spec.ts
```

Run UI tests separately:

```bash
npx playwright test --grep-invert "API"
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

### Playwright UI and API Automation

Latest local execution:

- 9 tests passed
- 0 failed
- Includes UI and API automation
- 3 API tests covering products, brands, and product search

### AI and LLM Testing

Six automated tests covering:

- Gemini response generation
- Response validation
- Answer relevancy evaluation
- Answer quality evaluation

Latest recorded local execution:

- 6 passed
- 0 failed
- Execution time: 27.81 seconds

Some LLM evaluations may encounter temporary Gemini API HTTP 503 errors. The test suite includes retry and skip handling for service unavailability.

### GitHub Actions

Latest successful workflow: #13

- API Automation Tests: Successful
- AI and LLM Tests: Successful
- Playwright UI Tests: Skipped intentionally
- Overall workflow: Successful

HTML test reports are uploaded as GitHub Actions artifacts.

## CI/CD

GitHub Actions automates the following:

- API automation using Playwright.
- AI/LLM testing using Python, Pytest, Gemini API, and DeepEval.
- HTML test report generation and artifact uploads.

**Note:** Playwright UI execution in GitHub Actions is currently disabled because Cloudflare protection blocks the CI browser. UI tests can be executed locally.

## Security

- API keys are stored in environment variables.
- `.env` is excluded from Git.
- GitHub Actions uses repository secrets for the Gemini API key.
- Never commit actual API keys or credentials.

## Author

**Vinay Kumar Pedda**

QA Automation Engineer | Playwright | Selenium | API Testing | AI/LLM Testing

GitHub: [VinayKumarP09](https://github.com/VinayKumarP09)