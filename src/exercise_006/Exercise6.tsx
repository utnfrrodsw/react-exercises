import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise6() {
  return (
    <ExerciseLayout
      number={6}
      nextTo={7}
      explanation={
        <>
          <p>
            En <code>TaskItem</code> agregamos un input para editar la
            descripción y un checkbox para marcar la tarea como completada. Los
            cambios se comunican a <code>TasksApp.tsx</code> mediante la prop{" "}
            <code>onChange</code>.
          </p>
          <p>
            En el padre, la función <code>handleItemUpdate</code> recorre el
            array con{" "}
            <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map">
              map
            </a>{" "}
            y reemplaza la tarea modificada, creando un nuevo array (sin mutar
            el estado anterior). Este es el enfoque recomendado en React para
            actualizar objetos dentro de un array en el estado.
          </p>
        </>
      }
      challenge={
        <p>
          Agregá un botón en cada tarea para eliminarla del listado.{" "}
          <code>TaskItem.tsx</code> debe notificar a <code>TasksApp.tsx</code>{" "}
          cuál tarea hay que borrar.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
