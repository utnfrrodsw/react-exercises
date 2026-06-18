import type { Task } from "./TaskClass.ts";

export function TaskItem({ task }: { task: Task }) {
    return (
        <li>
            {task.description} - {task.done ? 'Completada' : 'Pendiente'}
        </li>
    )
}