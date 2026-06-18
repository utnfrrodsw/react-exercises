import { useState } from "react";
import { TaskItem } from "./TaskItem.tsx";
import { Task } from "./TaskClass.ts";
import { AddTask } from "./AddTask.tsx";

export function TasksApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nextId, setNextId] = useState(0);

  const handleNewTask = (text: string) => {
    setTasks([
      ...tasks,
      {
        id: nextId,
        description: text,
        done: false,
      },
    ]);
    setNextId(nextId + 1);
  };

  const handleItemUpdate = (task: Task) => {
    const newArray = tasks.map((t) => {
      if (t.id !== task.id) {
        return t;
      }
      return task;
    });
    setTasks(newArray);
  };

  const handleDelete = (taskId: number) => {
    const newArray = tasks.filter((t) => t.id !== taskId);
    setTasks([...newArray]);
  };

  return (
    <>
      <AddTask handleNewTask={handleNewTask} />

      <ul>
        {tasks.map((task) => {
          return (
            <TaskItem
              key={task.id}
              task={task}
              onChange={handleItemUpdate}
              onDelete={handleDelete}
            />
          );
        })}
      </ul>
    </>
  );
}
