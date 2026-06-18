import { useState } from "react";
import type { Task } from "./TaskClass.ts";

declare type TaskItemProps = {
    task: Task;
    onChange:  (updatedTask: Task) => any,
    onDelete: (id: number) => any
}

export function TaskItem({ task, onChange, onDelete }: TaskItemProps) {

    const [isEditionTextMode, setIsEditionTextMode] = useState(false);
    const [currentlyEdition, setCurrentlyEdition] = useState("");

    const handleConfirmEdition = () => {
        if (currentlyEdition.trim() === '') {
            alert('Inresá un texto');
        }

        onChange({
            ...task,
            description: currentlyEdition
        });

        setIsEditionTextMode(false);
        setCurrentlyEdition("");
    }
    
    const handleEdit = () => {
        setCurrentlyEdition(task.description);
        setIsEditionTextMode(true);
    }

    const handleIsDoneChange = () => {
        onChange({
            ...task,
            done: !task.done
        });
    }

    return (
        <li>
            { isEditionTextMode ? 
                <>
                    <input 
                        value={currentlyEdition}
                        onChange={(e) => setCurrentlyEdition(e.target.value)}
                        />
                    <button onClick={handleConfirmEdition}>Confirmar</button>
                </>
                :
                <>
                    <span>{task.description}</span>
                    <button onClick={handleEdit}>Editar</button>
                </>
            }
            <input type="checkbox" checked={task.done} onChange={handleIsDoneChange} />
            <button onClick={() => onDelete(task.id)}>Eliminar</button>
        </li>
    )
}