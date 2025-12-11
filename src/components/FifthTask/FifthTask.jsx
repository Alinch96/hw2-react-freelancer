import clsx from "clsx";
import { FaReact, FaSchool } from "react-icons/fa";
import { FiLink } from "react-icons/fi";
import TaskTitle from "../TaskTitle/TaskTitle";
import searchResults from "./data.js";
import styles from "./FifthTask.module.css";

function getIcon(url) {
  const hostname = new URL(url).hostname;

  if (hostname.includes("react")) {
    return <FaReact size={24} color="#61dafb" />;
  }

  if (hostname.includes("w3schools")) {
    return <FaSchool size={22} color="#04AA6D" />;
  }

  return <FiLink size={22} color="#4b5563" />;
}

function FifthTask({ children }) {
  return (
    <div className={styles.container}>
      <TaskTitle number="5">{children}</TaskTitle>

      <div className={styles.resultsList}>
        {searchResults.map((result) => {
          const icon = getIcon(result.url);
          const hostname = new URL(result.url).hostname;

          return (
            <div
              key={result.id}
              className={clsx(
                styles.resultItem,
                styles.resultItemWithIcon
              )}
            >
              <div className={styles.iconWrapper}>{icon}</div>

              <div className={styles.resultContent}>
                <div className={styles.urlRow}>
                  <span className={styles.domain}>{hostname}</span>
                </div>

                <a
                  href={result.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.titleLink}
                >
                  <h3 className={styles.title}>{result.title}</h3>
                </a>

                <p className={styles.description}>
                  {result.description}
                </p>

                <div className={styles.linkRow}>
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    Перейти до ресурсу →
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FifthTask;
