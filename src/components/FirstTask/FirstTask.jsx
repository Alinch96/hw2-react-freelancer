import { useState } from "react";
import clsx from "clsx";
import TaskTitle from "../TaskTitle/TaskTitle";

import styles from "./FirstTask.module.css";

const INITIAL_STATE = {
  login: "",
  password: "",
};

const USERS = [
  { login: "alina", password: "12345" },
  { login: "maria", password: "123456" },
  { login: "taras", password: "1234" },
];

const MESSAGES = {
  SUCCESS: (
    <p
      className={clsx(
        styles.messageText,
        styles.messageSuccess
      )}
    >
      Welcome!
    </p>
  ),
  ERROR: (
    <p
      className={clsx(
        styles.messageText,
        styles.messageError
      )}
    >
      Unvalid login or password
    </p>
  ),
  IVAN: (
    <p
      className={clsx(
        styles.messageText,
        styles.messageIvan
      )}
    >
      User with a current login is not found
    </p>
  ),
};

const FirstTask = ({ children }) => {
  const [userData, setUserData] = useState(INITIAL_STATE);
  const [message, setMessage] = useState(null);

  const isFieldEmpty =
    userData.login.trim().length === 0 ||
    userData.password.trim().length === 0;

  const handleInputChange = (e) =>
    setUserData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFieldEmpty) return;

    const isValidUser = USERS.some(
      ({ login, password }) =>
        login === userData.login && password === userData.password
    );

    const isIvan =
      userData.login.toLowerCase() === "ivan" ||
      userData.login.toLowerCase() === "іван";

    if (isValidUser) setMessage("SUCCESS");
    else if (isIvan) setMessage("IVAN");
    else setMessage("ERROR");

    setUserData(INITIAL_STATE);
  };

  return (
    <div className={styles.taskWrapper}>
      <TaskTitle number="1">{children}</TaskTitle>

      <div className={styles.card}>
        <form
          onSubmit={handleSubmit}
          className={styles.form}
        >
          <div className={styles.field}>
            <label htmlFor="userLogin">
              Login:
              <input
                type="text"
                name="login"
                id="userLogin"
                placeholder="Enter your login"
                value={userData.login}
                onChange={handleInputChange}
              />
            </label>
          </div>

          <div className={styles.field}>
            <label htmlFor="userPassword">
              Password:
              <input
                type="password"
                name="password"
                id="userPassword"
                placeholder="Enter your password"
                value={userData.password}
                onChange={handleInputChange}
              />
            </label>
          </div>

          <div className={styles.actionsRow}>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isFieldEmpty}
            >
              Login
            </button>

            {message && (
              <div className={styles.messageWrapper}>
                {MESSAGES[message]}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default FirstTask;
