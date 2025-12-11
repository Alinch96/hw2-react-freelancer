import { useState } from "react";
import TaskTitle from "../TaskTitle/TaskTitle";
import styles from "./SixthTask.module.css";

const SixthTask = ({ children }) => {
  const [dishName, setDishName] = useState("");
  const [waitingList, setWaitingList] = useState([]);
  const [processingList, setProcessingList] = useState([]);
  const [completedList, setCompletedList] = useState([]);
  const [servedList, setServedList] = useState([]);

  const longestListLength = Math.max(
    waitingList.length,
    processingList.length,
    completedList.length
  );

  const isEmptyInput = dishName.trim().length === 0;

  const handleInputChange = (e) => setDishName(e.target.value);

  const addToWaitingList = (name) => {
    const newDish = {
      id: new Date().getTime(),
      name,
    };
    setWaitingList((prev) => [newDish, ...prev]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmptyInput) return;
    addToWaitingList(dishName);
    setDishName("");
  };

  const handleButtonClick = (dish) => {
    const isInWaitingList = waitingList.some(({ id }) => id === dish.id);
    const isInProcessingList = processingList.some(
      ({ id }) => id === dish.id
    );
    const isInCompletedList = completedList.some(
      ({ id }) => id === dish.id
    );

    const removeFromList = (prev) =>
      prev.filter(({ id }) => id !== dish.id);
    const addToList = (prev) => [dish, ...prev];

    if (isInWaitingList) {
      setWaitingList(removeFromList);
      setProcessingList(addToList);
      return;
    }
    if (isInProcessingList) {
      setProcessingList(removeFromList);
      setCompletedList(addToList);
      return;
    }
    if (isInCompletedList) {
      setCompletedList(removeFromList);
      setServedList(addToList);
      return;
    }
  };

  const generateTableRow = (list, i, buttonTitle) => {
    if (!list[i]) return <td key={`empty-${buttonTitle}-${i}`} />;

    return (
      <td key={list[i].id} className={styles.cell}>
        <div className={styles.cellInner}>
          <span className={styles.dishName}>{list[i].name}</span>
          <button
            type="button"
            className={styles.cellButton}
            onClick={() => handleButtonClick(list[i])}
          >
            {buttonTitle}
          </button>
        </div>
      </td>
    );
  };

  return (
    <div className={styles.taskWrapper}>
      <TaskTitle number="6">{children}</TaskTitle>

      <form
        onSubmit={handleSubmit}
        className={styles.form}
      >
        <label className={styles.formLabel}>
          Нова замовлена страва
          <input
            type="text"
            value={dishName}
            onChange={handleInputChange}
          />
        </label>
        <button
          type="submit"
          disabled={isEmptyInput}
        >
          Додати
        </button>
      </form>

      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>Очікують на виконання</th>
              <th>Виконуються</th>
              <th>Готові до виносу</th>
            </tr>
          </thead>
          <tbody>
            {longestListLength === 0 && (
              <tr>
                <td />
                <td />
                <td />
              </tr>
            )}
            {longestListLength > 0 &&
              Array.from({ length: longestListLength }).map((_, i) => (
                <tr key={i}>
                  {generateTableRow(waitingList, i, "Готувати")}
                  {generateTableRow(
                    processingList,
                    i,
                    "Приготовано"
                  )}
                  {generateTableRow(completedList, i, "Подано")}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className={styles.servedContainer}>
        <h3 className={styles.servedTitle}>Подані страви</h3>
        {servedList.length > 0 ? (
          <ol className={styles.servedList}>
            {servedList.map(({ id, name }) => (
              <li key={id} className={styles.servedItem}>
                {name}
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.servedEmpty}>Поки що немає поданих страв.</p>
        )}
      </div>
    </div>
  );
};

export default SixthTask;
