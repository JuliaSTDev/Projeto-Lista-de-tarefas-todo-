import React from "react"
import "./Count.css"
import { useTasks } from "../../context/useTasks"

export default function Count() {
  const { state } = useTasks(); // pega o estado do contexto
  const total = state.tasks.length; // total de tarefas
  const completed = state.tasks.filter((t) => t.completed).length; // tarefas concluídas
    return (
        <div className="couter-container">
            <div className="criadas">
                <p className="tarefa-criada">Tarefas Criadas</p>
                <p className="criada-number">{total}</p>
            </div>
            <div className="criadas">
                <p className="concluida">Concuídas</p>
                <div className="criada-number">{completed}</div>
            </div>
        </div>
    )
}
