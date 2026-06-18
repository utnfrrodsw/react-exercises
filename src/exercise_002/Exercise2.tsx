import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise2() {
  return (
    <ExerciseLayout
      number={2}
      nextTo={3}
      explanation={
        <>
          <p>
            Para completar el ejercicio anterior, renderizamos la lista de
            tareas usando la función{" "}
            <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map">
              map
            </a>{" "}
            del array. Esta función crea un nuevo array con el resultado de
            aplicar una función a cada elemento.
          </p>
          <p>
            En React usamos{" "}
            <a href="https://react.dev/learn/writing-markup-with-jsx">
              JSX
            </a>
            , que nos permite escribir markup similar a HTML dentro de
            JavaScript. Cuando abrimos llaves <code>{"{ }"}</code> dentro de
            JSX, podemos escribir cualquier expresión de JavaScript.
          </p>
          <p>
            Al renderizar listas, cada elemento necesita una prop{" "}
            <a href="https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key">
              key
            </a>{" "}
            única para que React pueda identificarlo entre re-renderizados.
          </p>
        </>
      }
      challenge={
        <p>
          Separá cada tarea en un componente nuevo llamado{" "}
          <strong>Task</strong> (crealo en <code>Task.tsx</code>). El componente
          debe recibir la tarea como prop y encargarse de renderizarla. Usalo
          desde <code>TasksApp.tsx</code>.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
