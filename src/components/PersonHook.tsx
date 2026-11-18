import { useEffect, useRef, useState, type JSX } from "react";
import { root } from "../main";

export function PersonHook(): JSX.Element {
  const [name, setName] = useState<string>("Джордан");
  const [surname, setSurname] = useState<string>("Валке");
  const [technology, setTechnology] = useState<string>("React");

  const nameRef = useRef<string>(name);
  const surnameRef = useRef<string>(surname);
  const technologyRef = useRef<string>(technology);

  // У React побічними ефектами називають операції, які взаємодіють із зовнішнім середовищем або виконують дії поза безпосереднім обчисленням JSX.

// Наприклад:
// - Звернення до localStorage.
// - Зміна заголовка вкладки браузера через document.title.
// - Отримання даних із сервера.
// - Підписка на події.
// - Робота з таймерами.
// Для таких операцій зазвичай використовується useEffect.

  useEffect(() => {
    console.log("useEffect для синхронізації стану");
    nameRef.current = name;
    surnameRef.current = surname;
    technologyRef.current = technology;
  });

  // Ініціалізація з localStorage + збереження при розмонтуванні
  useEffect(() => {
    console.log("Код, який виконується під час монтування компонента");
    const firstname = localStorage.getItem("name") ?? name;
    const lastname = localStorage.getItem("surname") ?? surname;
    const tech = localStorage.getItem("technology") ?? technology;
    console.log(firstname);
    console.log(lastname);
    console.log(tech);
    setName(firstname);
    setSurname(lastname);
    setTechnology(tech);

    document.title = `${firstname} ${lastname} - автор ${tech}`;

    return () => {
      console.log("React виконує функції очищення (Cleanup Function) усіх активних ефектів у відповідному дереві компонентів.");
      localStorage.setItem("name", nameRef.current);
      localStorage.setItem("surname", surnameRef.current);
      localStorage.setItem("technology", technologyRef.current);
    };
  }, []);

  const unmount = (): void => {
      root.unmount();
      console.log("Компонент видалено");
  };

  console.log("React виконує рендеринг.");
  return (
    <div className="card">
      <h3>Ім'я: {name}</h3>
      <h3>Прізвище: {surname}</h3>
      <h3>Технологія / Мова програмування: {technology}</h3>

      <div className="form">
        <label>
          Ім'я:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Прізвище:
          <input
            type="text"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
          />
        </label>

        <label>
          Технологія / Мова:
          <input
            type="text"
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
          />
        </label>
      </div>

      <button onClick={unmount}>
        Зберегти дані та видалити компонент
      </button>
    </div>
  );
}