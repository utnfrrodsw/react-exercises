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
        return (
          <li key={task.id}>
            {task.description} - {task.done ? "Completada" : "Pendiente"}
          </li>
        );
      })}
    </ul>
  );
}
