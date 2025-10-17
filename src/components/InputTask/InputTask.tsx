import React, { useState } from "react";
import "./InputTask.css";
import { ReactComponent as IconButton } from "../../assets/IconButton.svg";
// import { saveTask } from '../utils/taskStorage';
import { useTasks } from "../../context/useTasks";

export default function InputTask() {
  const [task, setTask] = useState("");
  const { addTask } = useTasks();

  const handleAdd = () => {
    if (task.trim()) {
      console.log("Botão clicado, tarefa a adicionar:", task);
      addTask(task);
      setTask("");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Adicione uma tarefa..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="input"
      />
      {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
      <button className="button" onClick={handleAdd}>
        Criar
        <IconButton className="button-icon" fill="#F2F2F2" />
      </button>
    </div>
  );
}
