// /context/useTasks.ts
import { useContext } from "react";
import { TasksContext } from "./TasksContext";

import type { TasksContextValue } from "./TasksContext";

export const useTasks = (): TasksContextValue => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks deve ser usado dentro de um TasksProvider");
  }
  return context;
};