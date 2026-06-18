import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise7() {
  return (
    <ExerciseLayout
      number={7}
      nextTo={8}
      explanation={
        <>
          <p>
            Agregamos un botón de eliminar en cada <code>TaskItem</code>.{" "}
            <code>TasksApp.tsx</code> recibe el id de la tarea y usa{" "}
            <a href="https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter">
              filter
            </a>{" "}
            para crear un nuevo array sin la tarea eliminada.
          </p>
          <p>
            Nuevamente, no mutamos el estado: <code>filter</code> devuelve un
            array nuevo que reemplaza al anterior mediante{" "}
            <code>setTasks</code>.
          </p>
        </>
      }
      challenge={
        <p>
          En <code>TasksApp.tsx</code>, agregá filtros para el listado: uno por
          texto (que busque en la descripción) y otro por estado (todas, solo
          pendientes o solo realizadas). El listado visible debe actualizarse
          según los filtros seleccionados, sin modificar el array original de
          tareas.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
