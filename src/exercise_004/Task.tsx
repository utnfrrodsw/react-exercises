export function Task({ task }: { task: { id: number; description: string; done: boolean } }) {
    return (
        <li>
            {task.description} - {task.done ? 'Completada' : 'Pendiente'}
        </li>
    )
}