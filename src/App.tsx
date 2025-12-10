import type { JSX } from "react";
import { PersonHook } from "./components/PersonHook.tsx";

export function App(): JSX.Element {
  return (
    <div className="app">
      <h1>React + TypeScript + Vite</h1>
      <PersonHook />
    </div>
  );
}
