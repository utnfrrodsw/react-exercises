export function Task({ task }: any) {
    return (
        <li>
            {task.description} - {task.done ? 'Completada' : 'Pendiente'}
        </li>
    )
}