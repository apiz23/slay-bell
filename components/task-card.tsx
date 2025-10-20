"use client";

import { Task } from "@/lib/type";

interface TaskCardProps {
    task: Task;
    slayMode: boolean;
    handleRemove: (id: number) => void;
}

export default function TaskCard({
    task,
    slayMode,
    handleRemove,
}: TaskCardProps) {
    return (
        <div
            className={`flex justify-between items-center p-3 rounded border ${
                task.done
                    ? "bg-gray-300 line-through"
                    : slayMode
                    ? "bg-white text-black shadow-md animate-pulse"
                    : "bg-white"
            }`}
        >
            <span>{task.text}</span>
            <div className="flex gap-2">
                <span>{new Date(task.dueTime).toLocaleString()}</span>
                <button
                    className="px-2 py-1 bg-red-500 text-white rounded"
                    onClick={() => handleRemove(task.id)}
                >
                    Remove
                </button>
            </div>
        </div>
    );
}
