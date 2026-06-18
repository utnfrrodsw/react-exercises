import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise3() {
  return (
    <ExerciseLayout
      number={3}
      nextTo={4}
      explanation={
        <>
          <p>
            Creamos un componente <strong>Task</strong> en{" "}
            <code>Task.tsx</code> que recibe un objeto <code>task</code> como{" "}
            <a href="https://react.dev/learn/passing-props-to-a-component">
              prop
            </a>{" "}
            y se encarga de renderizar un <code>&lt;li&gt;</code> con la
            descripción y el estado de la tarea.
          </p>
          <p>
            En <code>TasksApp.tsx</code>, usamos <code>map</code> para recorrer
            el array y renderizar un <code>&lt;Task&gt;</code> por cada
            elemento, pasándole la tarea correspondiente. La prop{" "}
            <code>key</code> sigue estando en el componente hijo dentro del{" "}
            <code>map</code>.
          </p>
        </>
      }
      challenge={
        <p>
          En <code>TasksApp.tsx</code>, agregá un campo de texto (
          <code>&lt;input&gt;</code>) con un botón por encima del listado para
          poder agregar nuevas tareas. Al hacer clic en el botón, la tarea
          ingresada debe aparecer en la lista.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
