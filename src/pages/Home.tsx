import { Link } from "react-router";

const exercises = [
  { number: 1, title: "Renderizar una lista de tareas" },
  { number: 2, title: "Extraer un componente Task" },
  { number: 3, title: "Agregar tareas con un input" },
  { number: 4, title: "Extraer el componente AddTask" },
  { number: 5, title: "Editar y marcar tareas como completadas" },
  { number: 6, title: "Eliminar tareas" },
  { number: 7, title: "Filtrar tareas" },
  { number: 8, title: "Acciones masivas sobre el listado" },
  { number: 9, title: "Gestionar el estado con useReducer" },
  { number: 10, title: "Estilizar la aplicación" },
];

export function Home() {
  return (
    <div className="home-page">
      <h1>Ejercicios de React</h1>
      <p className="home-intro">
        Serie progresiva de ejercicios para aprender React construyendo una
        aplicación de listado de tareas. Cada ejercicio agrega una funcionalidad
        nueva sobre la base del anterior.
      </p>

      <div className="home-notice">
        <p>
          <strong>Cómo funciona:</strong> el enunciado de cada ejercicio es la
          solución del ejercicio anterior. Al abrir un ejercicio, a la izquierda
          vas a encontrar la explicación de lo que se implementó y el nuevo
          desafío; a la derecha, la aplicación tal como quedó hasta ese momento.
        </p>
        <p>
          Trabajá en <code>TasksApp.tsx</code> y los demás componentes de cada
          carpeta <code>src/exercise_XXX/</code>. No modifiques{" "}
          <code>ExerciseN.tsx</code>: ese archivo solo contiene las instrucciones.
          Cuando termines, podés avanzar al siguiente ejercicio con el botón al
          pie de las instrucciones.
        </p>
      </div>

      <h2>Ejercicios</h2>
      <ul className="exercise-list">
        {exercises.map(({ number, title }) => (
          <li key={number}>
            <Link to={`/exercises/${number}`}>
              Ejercicio {number} — {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
