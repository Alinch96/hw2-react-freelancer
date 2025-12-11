import { useEffect, useState } from "react";
import FirstTask from "./components/FirstTask/FirstTask";
import SecondTask from "./components/SecondTask/SecondTask";
import ThirdTask from "./components/ThirdTask/ThirdTask";
import FifthTask from "./components/FifthTask/FifthTask";
import SixthTask from "./components/SixthTask/SixthTask";

import styles from "./App.module.css";

function App() {
  const [taskSelect, setTaskSelect] = useState("");
  const [task, setTask] = useState(() => {
    return localStorage.getItem("task") ?? "";
  });

  const TASKS = {
    1: (
      <FirstTask>
        Авторизація користувача
      </FirstTask>
    ),
    2: (
      <SecondTask>
        Замовлення в літаку
      </SecondTask>
    ),
    3: (
      <ThirdTask>
        Елемент тренажера англійської
      </ThirdTask>
    ),
    5: (
      <FifthTask>
        Результати пошуку React в інтернеті
      </FifthTask>
    ),
    6: (
      <SixthTask>
        Замовлення в ресторані
      </SixthTask>
    ),
  };

  useEffect(() => {
    localStorage.setItem("task", task);
  }, [task]);

  return (
    <div className={styles.app}>
      <div className={styles.appInner}>
        <header className={styles.header}>
          <div className={styles.headerTitle}>
            <h1 className={styles.appTitle}>React тренажер задач</h1>
            <p className={styles.appSubtitle}>
              Оберіть номер завдання та перегляньте рішення.
            </p>
          </div>

          <div className={styles.controls}>
            <div className={styles.selectorBlock}>
              <label
                htmlFor="taskSelector"
                className={styles.selectorLabel}
              >
                Номер завдання
              </label>
              <select
                id="taskSelector"
                className={styles.taskSelect}
                value={taskSelect}
                onChange={(e) => {
                  setTaskSelect(e.target.value);
                }}
              >
                <option value="">Не вибрано</option>
                <option value="1">№1</option>
                <option value="2">№2</option>
                <option value="3">№3</option>
                <option value="5">№5</option>
                <option value="6">№6</option>
              </select>
            </div>

            <button
              type="button"
              className={styles.showButton}
              disabled={taskSelect === "" || taskSelect === task}
              onClick={() => setTask(taskSelect)}
            >
              Показати рішення {taskSelect && `для ${taskSelect}`}
            </button>
          </div>
        </header>

        <main className={styles.main}>
          {TASKS[task] ?? (
            <p className={styles.placeholder}>
              Оберіть завдання, щоб побачити рішення.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
