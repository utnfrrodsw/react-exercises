import { Link } from "react-router";
import type { ReactNode } from "react";

interface ExerciseLayoutProps {
  number: number;
  nextTo?: number;
  explanation?: ReactNode;
  challenge: ReactNode;
  children?: ReactNode;
}

export function ExerciseLayout({
  number,
  nextTo,
  explanation,
  challenge,
  children,
}: ExerciseLayoutProps) {
  return (
    <div className="exercise-page">
      <header className="exercise-header">
        <Link to="/">← Inicio</Link>
        <h1>Ejercicio {number}</h1>
      </header>

      <div className="exercise-columns">
        <aside className="exercise-panel exercise-panel--instructions">
          {explanation && (
            <section className="exercise-section">
              <h2>Lo que hicimos</h2>
              {explanation}
            </section>
          )}

          <section className="exercise-section">
            <h2 className="challenge-title">Tu desafío</h2>
            {challenge}
          </section>

          {nextTo && (
            <Link to={`/exercises/${nextTo}`} className="btn-next">
              Ir al ejercicio {nextTo} →
            </Link>
          )}
        </aside>

        <main className="exercise-panel exercise-panel--app">
          <h2>Aplicación</h2>
          <div className="exercise-sandbox">{children}</div>
        </main>
      </div>
    </div>
  );
}
