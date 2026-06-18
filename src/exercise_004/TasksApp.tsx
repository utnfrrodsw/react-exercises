import { useState } from "react";
import { Task } from "./Task.tsx";

export function TasksApp() {
  const [tasks, setTasks] = useState<
    { id: number; description: string; done: boolean }[]
  >([]);
  const [nextId, setNextId] = useState(0);
  const [newDescription, setNewDescription] = useState("");

  const handleButtonClick = () => {
    if (newDescription.trim() === "") {
      alert("Ingresá una descripción");
      return;
    }
    setTasks([
      ...tasks,
      {
        id: nextId,
        description: newDescription,
        done: false,
      },
    ]);
    setNewDescription("");
    setNextId(nextId + 1);
  };

  return (
    <>
      <input
        type="text"
        value={newDescription}
        onChange={(e) => setNewDescription(e.target.value)}
      />
      <button onClick={handleButtonClick}>Agregar</button>

      <ul>
        {tasks.map((task) => {
          return <Task key={task.id} task={task} />;
        })}
      </ul>
    </>
  );
}
