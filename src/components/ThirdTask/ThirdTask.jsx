import React from "react";
import clsx from "clsx";
import TaskTitle from "../TaskTitle/TaskTitle";

import styles from "./ThirdTask.module.css";

const TRANSLATION = "качка";

const RESULT_OPTIONS = {
  CORRECT: {
    message: (
      <p
        className={clsx(
          styles.messageText,
          styles.messageSuccess
        )}
      >
        Правильно. Молодець!
      </p>
    ),
    cardBorderClass: styles.cardBorderSuccess,
  },
  WRONG: {
    message: (
      <p
        className={clsx(
          styles.messageText,
          styles.messageError
        )}
      >
        Невірно, спробуйте ще раз
      </p>
    ),
    cardBorderClass: styles.cardBorderError,
  },
};

const ThirdTask = ({ children }) => {
  const [userTranslation, setUserTranslation] = React.useState("");
  const [result, setResult] = React.useState(null);

  const isEmptyInput = userTranslation.trim().length === 0;
  const getMessage = () => RESULT_OPTIONS[result]?.message;
  const getBorderClass = () => RESULT_OPTIONS[result]?.cardBorderClass;

  const handleChange = (e) => {
    setUserTranslation(e.target.value);
  };

  const handleFocus = () => {
    setResult(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmptyInput) return;

    if (userTranslation.trim().toLowerCase() === TRANSLATION) {
      setResult("CORRECT");
    } else {
      setResult("WRONG");
    }
  };

  return (
    <div className={styles.taskWrapper}>
      <TaskTitle number="3">{children}</TaskTitle>

      <div className={styles.cardContainer}>
        {result && getMessage()}
        <div
          className={clsx(
            styles.card,
            getBorderClass()
          )}
        >
          <img
            src="https://th.bing.com/th/id/R.f2051fd35468afe8dd5fd3b779736ebe?rik=LHHIegbyChFg0w&riu=http%3a%2f%2fpngimg.com%2fuploads%2fduck%2fduck_PNG5011.png&ehk=rQWzpRQO6sbnWoOy%2bEUePjUWCrYPdODCALWNux0OhM4%3d&risl=1&pid=ImgRaw&r=0"
            alt="Duck"
            width="100"
            height="150"
            className={styles.cardImage}
          />
          <h3 className={styles.cardWord}>duck</h3>
          <form
            onSubmit={handleSubmit}
            className={styles.form}
          >
            <label>
              Ваш переклад:
              <input
                type="text"
                value={userTranslation}
                onChange={handleChange}
                onFocus={handleFocus}
              />
            </label>
            <button
              type="submit"
              disabled={isEmptyInput}
            >
              Перевірити
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ThirdTask;
