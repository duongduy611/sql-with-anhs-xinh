import type { TestQuestion } from '../content/tests';
import { checkAnswer, type CheckResult } from './check';

export async function gradeTestQuestion(
  question: TestQuestion,
  answer: string,
): Promise<CheckResult> {
  if (question.kind === 'choice') {
    const picked = answer.trim();
    if (!picked) {
      return {
        correct: false,
        message: 'Chưa chọn đáp án.',
        userResult: null,
        expectedResult: null,
      };
    }
    const chosen = question.options.find((option) => option.id === picked);
    const expected = question.options.find(
      (option) => option.id === question.correctOptionId,
    );
    const correct = picked === question.correctOptionId;
    return {
      correct,
      message: correct
        ? question.explanation
        : `Bạn chọn “${chosen?.text ?? picked}”. Đáp án đúng: “${expected?.text ?? question.correctOptionId}”. ${question.explanation}`,
      userResult: null,
      expectedResult: null,
    };
  }

  return checkAnswer(answer, question.solutionSql, question.orderMatters);
}
