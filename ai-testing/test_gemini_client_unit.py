import os
from types import SimpleNamespace

os.environ.setdefault("GEMINI_API_KEY", "unit-test-key")

import gemini_client


def test_generate_response_returns_text(monkeypatch):
    expected_response = "Software testing helps identify defects."

    def mock_generate_content(**kwargs):
        return SimpleNamespace(text=expected_response)

    monkeypatch.setattr(
        gemini_client.client.models,
        "generate_content",
        mock_generate_content
    )

    result = gemini_client.generate_response(
        "Explain software testing"
    )

    assert result == expected_response
    assert result.strip()