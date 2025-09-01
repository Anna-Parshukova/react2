import css from "./Feedback.module.css";

export default function Feedback({ feedback, total, positivePercentage }) {
  return (
    <div className={css.wrapper}>
      <h2>Statistics</h2>
      <p>Good: {feedback.good}</p>
      <p>Neutral: {feedback.neutral}</p>
      <p>Bad: {feedback.bad}</p>
      <p>Total: {total}</p>
      <p>Positive feedback: {positivePercentage}%</p>
    </div>
  );
}
