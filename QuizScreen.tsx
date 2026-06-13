import type { Answers, Question } from '../types';

interface QuizScreenProps {
  questions: Question[];
  currentIndex: number;
  answers: Answers;
  onSelect: (questionId: string, optionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  onFinish: () => void;
}

const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function QuizScreen({ questions, currentIndex, answers, onSelect, onNext, onBack, onSkip, onFinish }: QuizScreenProps) {
  const question = questions[currentIndex];
  const selected = answers[question.id];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const answeredCount = questions.filter((item) => answers[item.id]).length;

  return (
    <main className="screen quiz-screen">
      <section className="quiz-card">
        <div className="progress-wrap">
          <div className="progress-label">
            <span>Pertanyaan {currentIndex + 1} dari {questions.length}</span>
            <span>{answeredCount} terjawab</span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="question-block">
          <p className="question-text">{question.text}</p>
          <p className="reminder">{question.reminder}</p>
        </div>

        <div className="option-list">
          {question.options.map((option, index) => {
            const active = selected === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`option-button ${active ? 'active' : ''}`}
                onClick={() => onSelect(question.id, option.id)}
              >
                <span className="option-letter">{letters[index]}</span>
                <span>{option.text}</span>
              </button>
            );
          })}
        </div>

        <div className="quiz-actions">
          <button className="ghost-button" type="button" onClick={onBack} disabled={currentIndex === 0}>Kembali</button>
          <button className="ghost-button" type="button" onClick={onSkip}>Lewati</button>
          {currentIndex === questions.length - 1 ? (
            <button className="primary-button" type="button" onClick={onFinish}>Lihat hasil</button>
          ) : (
            <button className="primary-button" type="button" onClick={onNext} disabled={!selected}>Lanjut</button>
          )}
        </div>
      </section>
    </main>
  );
}
