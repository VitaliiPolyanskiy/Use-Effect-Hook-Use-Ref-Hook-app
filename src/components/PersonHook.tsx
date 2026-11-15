import { useEffect, useRef, useState, type JSX } from "react";
import { root } from "../main";

export function PersonHook(): JSX.Element {
  const [name, setName] = useState<string>("Джордан");
  const [surname, setSurname] = useState<string>("Валке");
  const [technology, setTechnology] = useState<string>("React");

  const nameRef = useRef<string>(name);
  const surnameRef = useRef<string>(surname);
  const technologyRef = useRef<string>(technology);

  useEffect(() => {
    nameRef.current = name;
    surnameRef.current = surname;
    technologyRef.current = technology;
  });

  // Ініціалізація з localStorage + збереження при розмонтуванні
  useEffect(() => {
    const firstname = localStorage.getItem("name") ?? name;
    const lastname = localStorage.getItem("surname") ?? surname;
    const tech = localStorage.getItem("technology") ?? technology;

    setName(firstname);
    setSurname(lastname);
    setTechnology(tech);

    document.title = `${firstname} ${lastname} - автор ${tech}`;

    return () => {
      localStorage.setItem("name", nameRef.current);
      localStorage.setItem("surname", surnameRef.current);
      localStorage.setItem("technology", technologyRef.current);
    };
  }, []);

  const unmount = (): void => {
      root.unmount();
      const elemDOM = document.getElementById("root");
      if(elemDOM)
        elemDOM.innerHTML = "<h2>Компонент видалено</h2>";
  };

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