import { useReducer, useState } from "react";
import { TaskItem } from "./TaskItem.tsx";
import { Task } from "./TaskClass.ts";
import { AddTask } from "./AddTask.tsx";
import { tasksReducer } from "./tasksReducer.ts";

export function TasksApp() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  const [nextId, setNextId] = useState(0);

  const [textFilter, setTextFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  let tasksToShow = tasks.filter((t) => {
    return t.description.toLowerCase().includes(textFilter.toLowerCase());
  });

  if (statusFilter !== "") {
    tasksToShow = tasksToShow.filter((t) => {
      return statusFilter === "pending" ? !t.done : t.done;
    });
  }

  const handleNewTask = (text: string) => {
    dispatch({
      type: "add",
      payload: {
        id: nextId,
        description: text,
        done: false,
      },
    });
    setNextId(nextId + 1);
  };

  const handleItemUpdate = (task: Task) => {
    dispatch({
      type: "change",
      payload: task,
    });
  };

  const handleDelete = (taskId: number) => {
    dispatch({
      type: "delete",
      payload: {
        id: taskId,
      },
    });
  };

  const handleDeleteAll = () => {
    dispatch({
      type: "delete_all",
    });
  };

  const handleSetAllAsDone = () => {
    dispatch({
      type: "all_done",
    });
  };

  const handleSetAllAsPending = () => {
    dispatch({
      type: "all_pending",
    });
  };

  return (
    <>
      <h2>Acciones</h2>
      <button onClick={handleDeleteAll}>Eliminar todas</button>
      <button onClick={handleSetAllAsDone}>
        Marcar todas como realizadas
      </button>
      <button onClick={handleSetAllAsPending}>
        Marcar todas como pendientes
      </button>

      <h2>Filtros</h2>
      <input
        placeholder="Buscar..."
        value={textFilter}
        onChange={(e) => setTextFilter(e.target.value)}
      />

      <div>
        <label>Estado </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value={""}>-- No filtrar --</option>
          <option value={"pending"}>Pendientes</option>
          <option value={"done"}>Realizadas</option>
        </select>
      </div>

      <AddTask handleNewTask={handleNewTask} />

      <ul>
        {tasksToShow.map((task) => {
          return (
            <TaskItem
              key={task.id}
              task={task}
              onChange={handleItemUpdate}
              onDelete={handleDelete}
            />
          );
        })}
      </ul>
    </>
  );
}
