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

  // Инициализация из localStorage + сохранение при размонтировании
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
        elemDOM.innerHTML = "<h2>Компонент удалён</h2>";
  };

  return (
    <div className="card">
      <h3>Имя: {name}</h3>
      <h3>Фамилия: {surname}</h3>
      <h3>Технология / Язык программирования: {technology}</h3>

      <div className="form">
        <label>
          Имя:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Фамилия:
          <input
            type="text"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
          />
        </label>

        <label>
          Технология / Язык:
          <input
            type="text"
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
          />
        </label>
      </div>

      <button onClick={unmount}>
        Сохранить данные и удалить компонент
      </button>
    </div>
  );
}
