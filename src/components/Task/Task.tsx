import React from "react";
import { ReactComponent as Trash } from "../../assets/Trash.svg";
import { ReactComponent as Check } from "../../assets/Check.svg";
import { ReactComponent as NoCheck } from "../../assets/NoCheck.svg";
import "./Task.css";

interface TaskProps {
  id: string;
  title: string;
  done: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function Task({
  id,
  title,
  done,
  onToggle,
  onDelete,
}: TaskProps) {
  return (
    <div className="task-container">
      {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
      <button
        className={`check-btn ${done ? "checked" : ""}`}
        onClick={() => onToggle(id.toString())}
      >
        {done ? <Check fill="#5E60CE" /> : <NoCheck  fill="#4EA8DE"/>}
      </button>

      <p className={`task-text ${done ? "done" : ""}`}>{title}</p>

      {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
      <button className="delete-btn" onClick={() => onDelete(id.toString())}>
        <Trash fill="#808080"/>
      </button>
    </div>
  );
}
