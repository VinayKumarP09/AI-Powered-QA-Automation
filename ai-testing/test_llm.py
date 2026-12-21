
"""
from gemini_client import generate_response

prompt = "What is software testing? Explain in 3 sentences."

response = generate_response(prompt)

print("\nGemini Response:")
print(response)

assert response.strip(), "LLM returned an empty response"
"""


import pytest
from gemini_client import generate_response


@pytest.fixture(scope="module")
def llm_response():
    prompt = """
    Explain software testing, its main purpose,
    and three benefits in simple language.
    """
    return generate_response(prompt)


def test_response_is_not_empty(llm_response):
    assert llm_response.strip(), "Gemini returned an empty response"


def test_response_has_sufficient_detail(llm_response):
    word_count = len(llm_response.split())
    assert word_count >= 25, f"Response is too short: {word_count} words"


def test_response_contains_testing_concepts(llm_response):
    response = llm_response.lower()

    expected_terms = ["testing", "software", "bugs"]

    for term in expected_terms:
        assert term in response, f"Expected concept missing: {term}"
