import React from "react";
import "./App.css";
import Header from "./components/Header/Header";
import InputTask from "./components/InputTask/InputTask";
import NoTask from "./components/noTask/Notask";
import Count from "./components/Count/Count";
import Task from "./components/Task/Task";
import { useTasks } from "./context/useTasks";
import { TaskPops } from "./context/TasksContext";

function App() {
  const {
    state: { tasks },
    toggleTask,
    removeTask,
  } = useTasks();

  return (
      <div className="App">
        <Header />
        <div className="InputWrapper">
          <InputTask />
        </div>
        <div className="CountWrapper">
          <Count />
        </div>

        <div className="TaskListWrapper">
          {tasks.length === 0 ? (
            <div className="NoTaskWrapper">
              <NoTask />
            </div>
          ) : (
            tasks.map((task: TaskPops) => (
              <Task
                key={task.id}
                id={task.id}
                title={task.text}
                done={task.completed}
                onToggle={toggleTask}
                onDelete={removeTask}
              />
            ))
          )}
        </div>
      </div>
  );
}

export default App;
