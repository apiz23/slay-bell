"use client";

import { Task } from "@/lib/type";
import { useState } from "react";

interface AddTaskFormProps {
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    triggerRoast: (taskId: number) => void;
}

export default function AddTaskForm({
    tasks,
    setTasks,
    triggerRoast,
}: AddTaskFormProps) {
    const [text, setText] = useState("");
    const [dueTime, setDueTime] = useState("");

    const handleAddTask = () => {
        if (!text || !dueTime) return;

        const newTask: Task = {
            id: Date.now(),
            text,
            dueTime,
            done: false,
        };
        setTasks([...tasks, newTask]);
        setText("");
        setDueTime("");

        const diff = new Date(dueTime).getTime() - Date.now();
        if (diff > 0) {
            setTimeout(() => triggerRoast(newTask.id), diff);
        } else {
            triggerRoast(newTask.id);
        }
    };

    return (
        <div className="flex justify-center gap-2">
            <input
                type="text"
                placeholder="Task description"
                className="px-3 py-2 rounded border w-60"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <input
                type="datetime-local"
                className="px-3 py-2 rounded border"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
            />
            <button
                className="px-4 py-2 bg-pink-500 text-white rounded font-bold"
                onClick={handleAddTask}
            >
                Add
            </button>
        </div>
    );
}
