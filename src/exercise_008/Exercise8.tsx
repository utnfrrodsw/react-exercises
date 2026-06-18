import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise8() {
  return (
    <ExerciseLayout
      number={8}
      nextTo={9}
      explanation={
        <>
          <p>
            Implementamos filtros en <code>TasksApp.tsx</code> usando{" "}
            <a href="https://react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state">
              estado derivado
            </a>
            : a partir del array completo de tareas y los valores de los
            filtros, calculamos <code>tasksToShow</code> en cada render.
          </p>
          <p>
            El filtro de texto compara la descripción en minúsculas con el
            texto ingresado. El filtro de estado usa un{" "}
            <code>&lt;select&gt;</code> controlado. Los filtros no alteran el
            array original; solo determinan qué tareas se muestran.
          </p>
        </>
      }
      challenge={
        <>
          <p>
            En <code>TasksApp.tsx</code>, agregá botones para las siguientes
            acciones masivas:
          </p>
          <ul>
            <li>Eliminar todas las tareas.</li>
            <li>Marcar todas como realizadas.</li>
            <li>Marcar todas como pendientes.</li>
          </ul>
        </>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
