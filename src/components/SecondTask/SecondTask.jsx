import { useEffect, useState } from "react";
import styles from "./SecondTask.module.css";
import TaskTitle from "../TaskTitle/TaskTitle";

const INITIAL_ORDER_VALUES = {
  newspaper: false,
  cognac: false,
  snack: "no",
  beer: "",
  chips: false,
};

const BACKGROUND_IMG = {
  business:
    "url('https://luxurylaunches.com/wp-content/uploads/2017/08/ACJ-EUR-in-4-1106x580.jpg')",
  economy:
    "url('https://c.pxhere.com/photos/a4/30/airplane_flight_sky-861785.jpg!d')",
};
const BACKGROUND_PROPERTIES = {
  backgroundPosition: "center center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};

const SecondTask = ({ children }) => {
  const [order, setOrder] = useState(() => ({
    ...INITIAL_ORDER_VALUES,
    ticketClass: "",
  }));

  const handleChange = (e, isCheckbox) =>
    setOrder((prev) => ({
      ...prev,
      [e.target.name]: isCheckbox ? e.target.checked : e.target.value,
    }));

  const handleTicketChange = (e) =>
    setOrder({ ...INITIAL_ORDER_VALUES, ticketClass: e.target.value });

  const getBackgroundStyle = () => {
    const backgroundImage = order.ticketClass
      ? BACKGROUND_IMG[order.ticketClass]
      : null;
    return {
      backgroundImage,
      ...BACKGROUND_PROPERTIES,
    };
  };

  const isButtonDisabled = () => {
    const { ticketClass, ...orderValues } = order;
    return Object.values(orderValues).every(
      (value) => !value || value === "no"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isButtonDisabled()) return; //щоб не можна було відправити пусте замовлення по клавіші Enter
    alert("Дякуємо за замовлення!");
    setOrder({ ...INITIAL_ORDER_VALUES, ticketClass: "" });
  };

  useEffect(() => {
    if (!order.cognac) {
      setOrder((prev) => ({ ...prev, snack: "no" }));
    }
  }, [order.cognac]);

  return (
    <div className={styles.taskWrapper}>
      <TaskTitle number="2"> {children}</TaskTitle>
      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.selectWrapper}>
            <label>
              Виберіть ваш клас:
              <select
                name="ticketClass"
                value={order.ticketClass}
                onChange={handleTicketChange}
              >
                <option value="">Не вибрано</option>
                <option value="business">Бізнес</option>
                <option value="economy">Економ</option>
              </select>
            </label>
          </div>
          {order.ticketClass && (
            <div
              className={styles.backgroundContainer}
              style={getBackgroundStyle()}
            >
              {order.ticketClass === "business" && (
                <div className={styles.checkboxWrapper}>
                  <label>
                    Газета
                    <input
                      type="checkbox"
                      name="newspaper"
                      checked={order.newspaper}
                      onChange={(e) => handleChange(e, true)}
                    />
                  </label>
                  <div className={styles.cognacWrapper}>
                    <label>
                      Коньяк
                      <input
                        type="checkbox"
                        name="cognac"
                        checked={order.cognac}
                        onChange={(e) => handleChange(e, true)}
                      />
                    </label>
                    {order.cognac && (
                      <fieldset className={styles.snackGroup}>
                        <legend className={styles.snackGroupLegend}>
                          Бажаєте закуску?
                        </legend>

                        <label className={styles.snackOption}>
                          <input
                            type="radio"
                            name="snack"
                            value="yes"
                            checked={order.snack === "yes"}
                            onChange={(e) => handleChange(e, false)}
                            className={styles.snackOptionInput}
                          />
                          <span className={styles.snackOptionLabel}>Так</span>
                        </label>

                        <label className={styles.snackOption}>
                          <input
                            type="radio"
                            name="snack"
                            value="no"
                            checked={order.snack === "no"}
                            onChange={(e) => handleChange(e, false)}
                            className={styles.snackOptionInput}
                          />
                          <span className={styles.snackOptionLabel}>Ні</span>
                        </label>
                      </fieldset>
                    )}
                  </div>
                </div>
              )}
              {order.ticketClass === "economy" && (
                <div>
                  <label>
                    Пиво
                    <select
                      name="beer"
                      value={order.beer}
                      onChange={(e) => handleChange(e, false)}
                    >
                      <option value="">Не вибрано</option>
                      <option value="light">Світле</option>
                      <option value="dark">Темне</option>
                    </select>
                  </label>
                  <label>
                    Чипси
                    <input
                      type="checkbox"
                      name="chips"
                      checked={order.chips}
                      onChange={(e) => handleChange(e, true)}
                    />
                  </label>
                </div>
              )}
            </div>
          )}
          {order.ticketClass && (
            <button type="submit" disabled={isButtonDisabled()}>
              Зробити замовлення
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default SecondTask;
