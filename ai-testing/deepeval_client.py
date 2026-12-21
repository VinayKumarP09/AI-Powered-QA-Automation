
import os
from pathlib import Path
from dotenv import load_dotenv
from deepeval.models import GeminiModel

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

gemini_evaluator = GeminiModel(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)
