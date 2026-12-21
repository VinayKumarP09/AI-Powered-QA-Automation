
import pytest
from google.genai.errors import ServerError

from deepeval import assert_test
from deepeval.test_case import LLMTestCase, SingleTurnParams
from deepeval.metrics import AnswerRelevancyMetric, GEval

from gemini_client import generate_response
from deepeval_client import gemini_evaluator


def test_answer_relevancy():
    try:
        prompt = "What are the benefits of software testing?"
        response = generate_response(prompt)

        test_case = LLMTestCase(
            input=prompt,
            actual_output=response
        )

        metric = AnswerRelevancyMetric(
            threshold=0.7,
            model=gemini_evaluator
        )

        assert_test(test_case, [metric])

    except ServerError as exc:
        pytest.skip(
            f"Gemini service temporarily unavailable: {exc}"
        )


def test_answer_quality():
    try:
        prompt = "Explain why regression testing is important."
        response = generate_response(prompt)

        test_case = LLMTestCase(
            input=prompt,
            actual_output=response
        )

        quality_metric = GEval(
            name="Answer Quality",
            criteria=(
                "Evaluate whether the answer accurately explains "
                "the importance of regression testing, provides "
                "relevant details, and is easy to understand."
            ),
            evaluation_params=[
                SingleTurnParams.INPUT,
                SingleTurnParams.ACTUAL_OUTPUT
            ],
            threshold=0.7,
            model=gemini_evaluator
        )

        assert_test(test_case, [quality_metric])

    except ServerError as exc:
        pytest.skip(
            f"Gemini service temporarily unavailable: {exc}"
        )
