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
      {tasks.map((task) => (
        <li key={task.id}></li>
      ))}
    </ul>
  );
}
