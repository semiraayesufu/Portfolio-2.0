/* Jesa AI's system architecture as a flow: five stages from inputs to outputs,
   guardrails running alongside every stage, and a note that every output comes from the student’s own materials.
   Content comes from the team's AI system sketch. */

const stages: { name: string; note: string; items: string[] }[] = [
  { name: 'Inputs', note: 'What the student gives Jesa', items: ['Course files (PDF, DOCX, PPTX)', 'Subject and difficulty', 'Language, from six options'] },
  { name: 'Pre-processing', note: 'Clean and prepare', items: ['Text extraction', 'Personal data removed', 'Course and difficulty context', 'Student ability score'] },
  { name: 'Models', note: 'Where the AI works', items: ['GPT-4 for reasoning', 'RAG grounding in the document', 'D-ID video explainers', 'IRT difficulty with scikit-learn'] },
  { name: 'Post-processing', note: 'Check before showing', items: ['Structured formatting', 'Confidence scoring', 'Profanity and bias filter', 'Source matching'] },
  { name: 'Outputs', note: 'What the student gets', items: ['Summaries', 'Adaptive quizzes', 'Flashcards', 'Multilingual videos'] },
];

const guardrails = [
  'Personal data removed before the model',
  'Encrypted in transit and at rest',
  'Zero data retention with OpenAI',
  'Topics above 2% errors flagged',
  'Rate limits on videos and requests',
  'Fallbacks when a step fails',
  'FERPA and GDPR compliant',
];

export default function JesaArch() {
  return (
    <figure className="ja">
      <div className="ja-grid">
        <ol className="ja-flow" aria-label="Jesa AI pipeline, from inputs to outputs">
          {stages.map((s, i) => (
            <li key={s.name} className="ja-stage">
              <div className="ja-head">
                <h3>{s.name}</h3>
                <p>{s.note}</p>
              </div>
              <ul className="ja-chips">{s.items.map(t => <li key={t}>{t}</li>)}</ul>
              {i < stages.length - 1 && <span className="ja-arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <aside className="ja-rail" aria-label="Guardrails across every stage">
          <h3>Guardrails</h3>
          <p>Across every stage</p>
          <ul>{guardrails.map(g => <li key={g}>{g}</li>)}</ul>
        </aside>
      </div>
      <p className="ja-loop"><span aria-hidden="true">↺</span> Everything Jesa produces comes from the course materials a student shares, so every quiz, flashcard and video stays relevant to what they are studying.</p>
      <figcaption>The AI system architecture of Jesa AI</figcaption>
    </figure>
  );
}
