import React, { useMemo, useState } from 'react';
import { Alert, Button, Card, GovernanceBadge, SectionHeader } from '../components/SharedUI';

interface Question {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  reference: string;
}

const questions: Question[] = [
  {
    id: 'q1',
    prompt: 'Which gas is most strongly associated with high-energy arcing in transformer oil interpretation?',
    options: ['Hydrogen (H2)', 'Acetylene (C2H2)', 'Methane (CH4)', 'Carbon monoxide (CO)'],
    answer: 'Acetylene (C2H2)',
    reference: 'IEC 60599',
  },
  {
    id: 'q2',
    prompt: 'For the simplified efficiency model used in this platform, how are load losses scaled?',
    options: ['Linearly with load factor', 'Proportional to load factor squared', 'Independent of load', 'Exponential with temperature'],
    answer: 'Proportional to load factor squared',
    reference: 'IEC 60076-1',
  },
  {
    id: 'q3',
    prompt: 'Which standard is used here as the base reference for aging acceleration factor (FAA)?',
    options: ['IEC 60422', 'IEEE C57.91', 'ASTM D3612', 'IEC 60156'],
    answer: 'IEEE C57.91',
    reference: 'IEEE C57.91',
  },
  {
    id: 'q4',
    prompt: 'What is the screening threshold for ratio-error pass/fail in the commissioning gate module?',
    options: ['±0.2%', '±0.5%', '±1.0%', '±2.0%'],
    answer: '±0.5%',
    reference: 'Testing workflow baseline',
  },
];

export const QuizPlatform = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () => questions.filter((question) => answers[question.id] === question.answer).length,
    [answers]
  );

  const percentage = Math.round((score / questions.length) * 100);

  const selectAnswer = (questionId: string, choice: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: choice }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionHeader
        title="Standards Fundamentals Quiz"
        subtitle="Knowledge check for core topics in design, diagnostics and testing workflows."
        breadcrumbs={['Standards & Learning', 'Quiz']}
        badge={<GovernanceBadge status="informational" />}
      />

      {!submitted && (
        <div className="space-y-5">
          {questions.map((question, index) => (
            <Card key={question.id} title={`Question ${index + 1}`}>
              <p className="mb-4 text-sm font-medium text-slate-800">{question.prompt}</p>
              <div className="grid gap-2 md:grid-cols-2">
                {question.options.map((option) => {
                  const isSelected = answers[question.id] === option;
                  return (
                    <button
                      key={option}
                      onClick={() => selectAnswer(question.id, option)}
                      className={`rounded border px-3 py-2 text-left text-sm transition ${
                        isSelected
                          ? 'border-secondary bg-blue-50 text-secondary'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-slate-500">Reference topic: {question.reference}</p>
            </Card>
          ))}

          <Button
            className="w-full"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit answers
          </Button>
        </div>
      )}

      {submitted && (
        <Card title="Assessment result">
          <div className="space-y-4 text-center">
            <p className="text-5xl font-bold text-slate-900">{percentage}%</p>
            <p className="text-sm text-slate-600">
              You answered {score} out of {questions.length} correctly.
            </p>
            {percentage >= 75 ? (
              <Alert type="success" message="Strong baseline understanding. Continue with advanced workflow training." />
            ) : (
              <Alert
                type="warning"
                message="Review the standards and learning sections, then retake to confirm understanding."
              />
            )}
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
              >
                Retake
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
