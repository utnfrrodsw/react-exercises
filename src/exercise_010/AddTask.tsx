import { useState } from "react";

export interface AddTaskProps {
    handleNewTask: (text: string) => any 
}

export function AddTask ({ handleNewTask }: AddTaskProps) {

    const [text, setText] = useState("");

    const handleButtonClick = () => {
        // Validamos que la descripción no esté vacía
        if (text.trim() === "") {
            alert("Ingresá una descripción")
            return;
        }
        // Agregamos la nueva tarea al final del arreglo
        handleNewTask(text);
        setText("");
    }

    return (
        <div>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                onClick={handleButtonClick}
            >
                Agregar
            </button>
        </div>
    )
}