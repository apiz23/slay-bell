import { Task } from "@/lib/type";
import { toast } from "sonner";

const roasts = [
    "WAKE UP QUEEN 💅",
    "Failure detected 🚨",
    "Productivity missing since 2023",
    "Hafiz, seriously? Again?",
    "Is this your main character era or what?",
    "The clock is ticking, bestie ⏰",
    "Your to-do list is crying rn",
    "Not you procrastinating again...",
];

const youtubeLinks = [
    "https://www.youtube.com/watch?v=SjHUb7NSrNk&list=PL9ggK-LbKST8rP9JaHSA4ojZ08OzA9NlZ",
    "https://www.youtube.com/embed/3JZ_D3ELwOQ?autoplay=1&loop=1&playlist=3JZ_D3ELwOQ",
    "https://www.youtube.com/watch?v=YwlUQhy0iI4?autoplay=1&loop=1&playlist=3JZ_D3ELwOQ",
    "https://www.youtube.com/embed/jNQXAC9IVRw?autoplay=1&loop=1&playlist=jNQXAC9IVRw",
];

interface AddTaskParams {
    text: string;
    dueDate?: Date;
    dueTime: string;
    category: string;
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    handleTriggerRoast: (id: number) => void;
}

export const addTask = ({
    text,
    dueDate,
    dueTime,
    category,
    tasks,
    setTasks,
    handleTriggerRoast,
}: AddTaskParams) => {
    if (!text.trim() || !dueDate) return;

    // 🕒 Combine date & time
    const [hours, minutes] = dueTime.split(":").map(Number);
    const dueDateTime = new Date(dueDate);
    dueDateTime.setHours(hours, minutes, 0, 0);

    const newTask: Task = {
        id: Date.now(),
        text,
        dueTime: dueDateTime.toISOString(),
        done: false,
        category, // ✅ added
    };

    setTasks([...tasks, newTask]);

    const timeUntilDue = dueDateTime.getTime() - Date.now();
    if (timeUntilDue > 0) {
        setTimeout(() => handleTriggerRoast(newTask.id), timeUntilDue);
    } else {
        console.log("Skipped roast: time already passed.");
    }

    toast.success("Task added ✨", {
        description: `Category: ${category || "No category"} 💅`,
        duration: 2000,
    });
};

//
// ✅ REMOVE TASK
//
interface RemoveTaskParams {
    id: number;
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export const removeTask = ({ id, tasks, setTasks }: RemoveTaskParams) => {
    setTasks(tasks.filter((t) => t.id !== id));
    toast.info("Task removed", {
        description: "As you wish, queen! 👑",
        duration: 2000,
    });
};

//
// ✅ TRIGGER ROAST (when deadline passed)
//
interface TriggerRoastParams {
    taskId: number;
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export const triggerRoast = ({ taskId, setTasks }: TriggerRoastParams) => {
    setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, done: true } : t))
    );

    const roast = roasts[Math.floor(Math.random() * roasts.length)];
    const youtubeSrc =
        youtubeLinks[Math.floor(Math.random() * youtubeLinks.length)];

    const iframe = document.createElement("iframe");
    iframe.src = youtubeSrc;
    iframe.width = "0";
    iframe.height = "0";
    iframe.allow = "autoplay";
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    toast.error("TASK OVERDUE! 🔔", {
        description: roast,
        duration: 5000,
    });

    if ("speechSynthesis" in window) {
        const msg = new SpeechSynthesisUtterance(roast);
        window.speechSynthesis.speak(msg);
    }

    // ✅ safer window reference
    (window as unknown as { _iframeRef?: HTMLIFrameElement })._iframeRef =
        iframe;
};
