import { ExerciseLayout } from "../components/ExerciseLayout.tsx";
import { TasksApp } from "./TasksApp.tsx";

export function Exercise10() {
  return (
    <ExerciseLayout
      number={10}
      explanation={
        <>
          <p>
            Reemplazamos múltiples llamadas a <code>setTasks</code> por un
            único{" "}
            <a href="https://react.dev/reference/react/useReducer">
              useReducer
            </a>{" "}
            en <code>TasksApp.tsx</code>. El estado del listado vive en el
            reducer (<code>tasksReducer.ts</code>) y cada operación se expresa
            como una acción con un <code>type</code> y un <code>payload</code>.
          </p>
          <p>
            Este patrón concentra la lógica de actualización en un solo lugar,
            lo que facilita entender qué cambios puede sufrir el estado y
            agregar nuevas operaciones sin dispersar lógica por el componente.
          </p>
        </>
      }
      challenge={
        <>
          <p>
            Es el último ejercicio de la serie. Aplicá estilos CSS en{" "}
            <code>TasksApp.tsx</code> (y los componentes de esta carpeta) para
            que la aplicación se vea prolija y usable. Podés crear un archivo
            de estilos (por ejemplo <code>TasksApp.css</code>) e importarlo en
            el componente.
          </p>
          <p>Algunas ideas para guiarte:</p>
          <ul>
            <li>Dar espacio y alineación coherentes a los distintos bloques.</li>
            <li>Estilizar botones, inputs y el formulario de alta.</li>
            <li>
              Diferenciar visualmente las tareas completadas de las pendientes.
            </li>
            <li>
              Hacer que la interfaz sea clara en pantallas chicas (responsive).
            </li>
          </ul>
          <p>
            Consultá la documentación de{" "}
            <a href="https://react.dev/learn#adding-styles">
              estilos en React
            </a>{" "}
            si necesitás repasar cómo importar CSS en un componente.
          </p>
        </>
      }
    >
      <TasksApp />
    </ExerciseLayout>
  );
}
