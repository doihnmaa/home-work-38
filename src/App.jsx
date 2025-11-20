import { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h1>React проект</h1>

      <Input
        placeholder="Введіть текст..."
        type="text"
        onChange={(e) => setValue(e.target.value)}
      />

      <Button
        text="Натисни"
        type="button"
        onClick={() => alert(`Ви ввели: ${value}`)}
      />
    </div>
  );
}

export default App;
