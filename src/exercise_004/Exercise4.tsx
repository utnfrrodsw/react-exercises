import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise4() {
  return (
    <ExerciseLayout
      number={4}
      nextTo={5}
      explanation={
        <>
          <p>
            Migramos el array de tareas fijo a estado con{" "}
            <a href="https://react.dev/reference/react/useState">useState</a> en{" "}
            <code>TasksApp.tsx</code>. Esto permite que el listado se actualice
            cuando agregamos una tarea nueva y que los cambios persistan entre
            re-renderizados.
          </p>
          <p>
            El input de texto es un{" "}
            <a href="https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable">
              componente controlado
            </a>
            : su valor está vinculado al estado <code>newDescription</code> y
            se actualiza con <code>onChange</code>. Al agregar una tarea,
            usamos el{" "}
            <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Spread_syntax">
              operador spread
            </a>{" "}
            (<code>[...tasks, nuevaTarea]</code>) para crear un nuevo array sin
            mutar el anterior.
          </p>
        </>
      }
      challenge={
        <p>
          Extraé el input y el botón a un componente nuevo llamado{" "}
          <strong>AddTask</strong> (<code>AddTask.tsx</code>).{" "}
          <code>TasksApp.tsx</code> debe seguir gestionando el listado de
          tareas; <code>AddTask</code> solo se encarga de capturar el texto y
          notificar al padre cuando el usuario quiere agregar una tarea.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
