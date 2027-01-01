

## Project Architecture

```mermaid
flowchart TD
    A[GitHub Repository] --> B[GitHub Actions CI/CD]

    B --> C[Playwright UI Automation]
    B --> D[Python Pytest AI Testing]

    C --> E[Practice Software Testing Website]

    D --> F[Gemini API]
    F --> G[LLM Response]
    G --> H[DeepEval Evaluation]

    H --> I[Answer Relevancy]
    H --> J[Answer Quality]

    C --> K[Test Reports]
    H --> K
    K --> L[HTML Reports and CI Artifacts]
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
- 4 passed
- 2 skipped
- 0 failed
- Execution time: 12.81 seconds

Some LLM evaluations may be skipped when the Gemini API returns HTTP 503 due to temporary service unavailability.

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
