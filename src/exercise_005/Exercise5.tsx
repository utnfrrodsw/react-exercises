import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise5() {
  return (
    <ExerciseLayout
      number={5}
      nextTo={6}
      explanation={
        <>
          <p>
            Extraímos el formulario de alta a un componente{" "}
            <strong>AddTask</strong> que encapsula su propio estado local para
            el texto del input. <code>TasksApp.tsx</code> le pasa una función{" "}
            <code>handleNewTask</code> como callback para recibir el texto
            cuando el usuario confirma.
          </p>
          <p>
            Este patrón de pasar funciones del padre al hijo es una forma de{" "}
            <a href="https://react.dev/learn/sharing-state-between-components">
              compartir estado entre componentes
            </a>
            : el hijo no conoce la estructura del listado, solo avisa que hay
            una tarea nueva.
          </p>
        </>
      }
      challenge={
        <p>
          Permití editar la descripción de cada tarea y marcarla como
          completada o pendiente mediante un checkbox. Modificá{" "}
          <code>TaskItem.tsx</code> para que el usuario pueda cambiar estos
          valores y notificá a <code>TasksApp.tsx</code> cuando una tarea se
          actualice.
        </p>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
