import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise9() {
  return (
    <ExerciseLayout
      number={9}
      nextTo={10}
      explanation={
        <>
          <p>
            Agregamos acciones masivas en <code>TasksApp.tsx</code> que operan
            sobre todo el listado: <code>handleDeleteAll</code> vacía el array,
            mientras que <code>handleSetAllAsDone</code> y{" "}
            <code>handleSetAllAsPending</code> recorren las tareas con{" "}
            <code>map</code> y crean copias con el campo <code>done</code>{" "}
            actualizado.
          </p>
          <p>
            A medida que crece la cantidad de operaciones sobre el estado, el
            componente principal concentra mucha lógica. En el próximo ejercicio
            vamos a reorganizar esto.
          </p>
        </>
      }
      challenge={
        <p>
          Migrá la gestión del listado de tareas en <code>TasksApp.tsx</code> de{" "}
          <code>useState</code> a{" "}
          <a href="https://react.dev/reference/react/useReducer">
            useReducer
          </a>
          . Creá un archivo <code>tasksReducer.ts</code> con un reducer que
          maneje las acciones: agregar, modificar, eliminar, eliminar todas,
          marcar todas como realizadas y marcar todas como pendientes.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
