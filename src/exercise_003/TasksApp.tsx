import { Task } from "./Task.tsx";

export function TasksApp() {
  const tasks = [
    {
      id: 1,
      description: "Aprobar Lógica",
      done: false,
    },
  ];

  return (
    <ul>
      {tasks.map((task) => {
        return <Task key={task.id} task={task} />;
      })}
    </ul>
  );
}
