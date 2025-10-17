import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  ReactNode,
  useMemo,
} from "react";

export interface TaskPops {
  id: string;
  text: string;
  completed: boolean;
}

type State = {
  tasks: TaskPops[];
};

type Action =
  | { type: "ADD_TASK"; payload: { text: string } }
  | { type: "TOGGLE_TASK"; payload: { id: string } }
  | { type: "REMOVE_TASK"; payload: { id: string } }
  | { type: "CLEAR_ALL" }
  | { type: "SET_TASKS"; payload: { tasks: TaskPops[] } };

  
export interface TasksContextValue {
  state: State;
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  clearAll: () => void;
  totalTasks: number;
}

const STORAGE_KEY = "@myapp:tasks";

function tasksReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TASK": {
      const id =
        // prefer crypto.randomUUID if available, fallback to timestamp+random
        (typeof crypto !== "undefined" && "randomUUID" in crypto
          ? (crypto as any).randomUUID()
          : `${Date.now()}-${Math.floor(Math.random() * 10000)}`) as string;

      const newTask: TaskPops = {
        id,
        text: action.payload.text,
        completed: false,
      };
      return { ...state, tasks: [newTask, ...state.tasks] }; // newest first
    }

    case "TOGGLE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, completed: !t.completed } : t
        ),
      };
    }

    case "REMOVE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload.id),
      };
    }

    case "CLEAR_ALL": {
      return { ...state, tasks: [] };
    }

    case "SET_TASKS": {
      return { ...state, tasks: action.payload.tasks };
    }

    default:
      return state;
  }
}

export const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export const TasksProvider = ({ children }: { children: ReactNode }) => {
  // Inicializa o estado direto do localStorage
  const [state, dispatch] = useReducer(
    tasksReducer,
    { tasks: [] },
    () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      console.log("Carregando tarefas do localStorage:", saved);
      return { tasks: saved ? JSON.parse(saved) : [] };
    }
  );

  // Salvar tarefas no localStorage sempre que mudar
  useEffect(() => {
    console.log("Salvando tarefas no localStorage:", state.tasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  }, [state.tasks]);

  // Funções do contexto
  const addTask = (text: string) => dispatch({ type: "ADD_TASK", payload: { text } });
  const toggleTask = (id: string) => dispatch({ type: "TOGGLE_TASK", payload: { id } });
  const removeTask = (id: string) => dispatch({ type: "REMOVE_TASK", payload: { id } });
  const clearAll = () => dispatch({ type: "CLEAR_ALL" });

  const totalTasks = state.tasks.length;

  const value = useMemo(
    () => ({ state, addTask, toggleTask, removeTask, clearAll, totalTasks }),
    [state, totalTasks]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
};
