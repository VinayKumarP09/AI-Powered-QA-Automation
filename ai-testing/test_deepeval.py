
from deepeval import assert_test
from deepeval.test_case import LLMTestCase
from deepeval.metrics import AnswerRelevancyMetric, GEval
from deepeval.test_case import SingleTurnParams

from gemini_client import generate_response
from deepeval_client import gemini_evaluator


def test_answer_relevancy():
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


def test_answer_quality():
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
