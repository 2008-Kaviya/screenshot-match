import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, CircleCheck, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HandoverProject } from "@/lib/handover-data";

const questions = [
  { prompt: "What would you check before making your first change?", options: ["Review the project decisions and open tasks", "Start a new feature straight away", "Wait for someone else to explain it"] },
  { prompt: "Where should you look for the current team context?", options: ["In the project handover and recent notes", "Only in old chat messages", "In a new document I create"] },
  { prompt: "If something important is unclear, what is the best next step?", options: ["Flag the open question and find its owner", "Assume what the previous team intended", "Leave it until the next meeting"] },
];

export function ProjectOnboarding({ project }: { project: HandoverProject }) {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[]>([]);
  const [complete, setComplete] = useState(false);
  const question = questions[step];
  const startQuiz = () => { setStep(0); setAnswers([]); setComplete(false); };
  const choose = (index: number) => setAnswers((current) => current[step] === undefined ? [...current, index] : current.map((answer, answerIndex) => answerIndex === step ? index : answer));
  const next = () => step < questions.length - 1 ? setStep(step + 1) : setComplete(true);
  const back = () => setStep(Math.max(0, step - 1));

  return <>
    <section className="onboarding-callout">
      <div className="callout-orbit" aria-hidden="true"><div className="callout-orbit-core"><Sparkles size={23} /></div><i /><i /><i /></div>
      <div className="onboarding-copy"><span className="section-kicker">YOUR NEXT STEP</span><h2>Pick up where the team left off.</h2><p>{project.nextStep}</p></div>
      <div className="callout-action"><span className="callout-duration">A quick guided introduction</span><Button className="start-quiz-button" onClick={startQuiz}>Start onboarding quiz <ArrowRight size={17} /></Button></div>
    </section>
    <div className="project-detail-grid">
      <section className="detail-section"><div className="section-heading"><div><span className="section-kicker">PROJECT CONTEXT</span><h2>What you’ll need to know</h2></div><span className="context-count">3 highlights</span></div><div className="context-list">{[
        ["01", "First, get the lay of the land", "Review the latest handover notes before changing shared components."],
        ["02", "Keep accessibility in the loop", "Every component change needs a keyboard and screen-reader check."],
        ["03", "Ship through the release checklist", "The design systems group owns the shared package releases."],
      ].map(([number, title, copy]) => <article className="context-item" key={number}><span className="context-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ChevronRight size={17} className="context-arrow" /></article>)}</div></section>
      <aside className="detail-rail"><section className="rail-section"><div className="section-heading rail-heading"><div><span className="section-kicker">HANDOVER</span><h2>Project pulse</h2></div><CircleCheck size={19} className="pulse-check" /></div><div className="project-progress-copy"><span>Ready to continue</span><strong>{project.progress}%</strong></div><div className="progress-track"><span style={{ width: `${project.progress}%` }} /></div><p className="progress-footnote">Core project context is in place</p></section><section className="rail-section"><div className="section-heading rail-heading"><div><span className="section-kicker">SHARED FILES</span><h2>Start here</h2></div><span className="context-count">{project.files.length}</span></div><ul className="project-file-list">{project.files.map((file, index) => <li key={file}><span className={`file-type-icon file-type-${index}`}><span>{index === 0 ? "DOC" : index === 1 ? "PDF" : "TXT"}</span></span><span className="shared-file-name">{file}</span><ArrowRight size={14} className="file-open-icon" /></li>)}</ul><Button variant="ghost" className="files-link-button">View all project files <ArrowRight size={14} /></Button></section></aside>
    </div>
    {step >= 0 && (complete || question) && <div className="quiz-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setStep(-1); }}><section className="quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="quiz-title"><header className="quiz-dialog-top"><span className="quiz-brand-mark"><Sparkles size={17} /></span><span>PROJECT ONBOARDING</span><Button variant="ghost" size="icon" className="quiz-close" aria-label="Close onboarding quiz" onClick={() => setStep(-1)}><X size={17} /></Button></header>{complete ? <div className="quiz-complete"><span className="quiz-complete-icon"><Check size={26} /></span><span className="section-kicker">ONBOARDING STARTED</span><h2 id="quiz-title">You’re ready to get going.</h2><p>Your introduction to {project.name} is complete. The next step is to review the open project notes.</p><Button onClick={() => setStep(-1)}>Back to project <ArrowRight size={16} /></Button></div> : question && <><div className="quiz-progress-line"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div><div className="quiz-content"><span className="section-kicker">QUESTION {step + 1} OF {questions.length}</span><h2 id="quiz-title">{question.prompt}</h2><div className="quiz-options" role="radiogroup" aria-label="Choose an answer">{question.options.map((option, index) => <button type="button" key={option} role="radio" aria-checked={answers[step] === index} className={`quiz-option${answers[step] === index ? " is-selected" : ""}`} onClick={() => choose(index)}><span className="quiz-option-mark">{answers[step] === index && <Check size={13} />}</span><span>{option}</span></button>)}</div></div><footer className="quiz-dialog-footer"><Button variant="ghost" className="quiz-back" disabled={step === 0} onClick={back}><ArrowLeft size={15} /> Back</Button><span>{step + 1} / {questions.length}</span><Button onClick={next} disabled={answers[step] === undefined}>{step === questions.length - 1 ? "Finish" : "Continue"}<ArrowRight size={15} /></Button></footer></>}</section></div>}
  </>;
}