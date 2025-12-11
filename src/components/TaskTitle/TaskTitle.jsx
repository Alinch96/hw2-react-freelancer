import styles from "./TaskTitle.module.css";

function TaskTitle({ number, children }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.badge}>Завдання {number}</div>
      <h2 className={styles.title}>{children}</h2>
    </div>
  );
}

export default TaskTitle;
