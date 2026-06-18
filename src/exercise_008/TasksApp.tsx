import { useState } from "react";
import { TaskItem } from "./TaskItem.tsx";
import { Task } from "./TaskClass.ts";
import { AddTask } from "./AddTask.tsx";

export function TasksApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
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
    setTasks([
      ...tasks,
      {
        id: nextId,
        description: text,
        done: false,
      },
    ]);
    setNextId(nextId + 1);
  };

  const handleItemUpdate = (task: Task) => {
    const newArray = tasks.map((t) => {
      if (t.id !== task.id) {
        return t;
      }
      return task;
    });
    setTasks(newArray);
  };

  const handleDelete = (taskId: number) => {
    const newArray = tasks.filter((t) => t.id !== taskId);
    setTasks([...newArray]);
  };

  return (
    <>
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
