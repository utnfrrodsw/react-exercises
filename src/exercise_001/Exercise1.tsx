import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise1() {
  return (
    <ExerciseLayout
      number={1}
      nextTo={2}
      challenge={
        <p>
          En <code>TasksApp.tsx</code>, renderizá la lista de tareas. Creá una
          lista desordenada (<code>&lt;ul&gt;</code>) y, dentro de ella,
          renderizá cada tarea como un elemento de lista (<code>&lt;li&gt;</code>
          ). Cada ítem debe mostrar la descripción de la tarea y si está
          completada o no.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
