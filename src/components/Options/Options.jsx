import css from "./Options.module.css";

export default function Options({ options, onLeaveFeedback, onReset, total }) {
  return (
    <div className={css.wrapper}>
      {options.map((option) => (
        <button
          key={option}
          className={css.button}
          onClick={() => onLeaveFeedback(option)}
        >
          {option}
        </button>
      ))}

      {/* Reset відображається тільки якщо є фідбек */}
      {total > 0 && (
        <button className={css.resetBtn} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}