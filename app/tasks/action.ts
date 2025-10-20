import { toast } from "sonner";

export type Task = {
    id: number;
    text: string;
    dueTime: string;
    done: boolean;
};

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
    "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&loop=1&playlist=dQw4w9WgXcQ",
    "https://www.youtube.com/embed/3JZ_D3ELwOQ?autoplay=1&loop=1&playlist=3JZ_D3ELwOQ",
    "https://www.youtube.com/embed/jNQXAC9IVRw?autoplay=1&loop=1&playlist=jNQXAC9IVRw",
];

// ✅ Properly typed interface for addTask
interface AddTaskParams {
    text: string;
    dueDate?: Date;
    dueTime: string;
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    handleTriggerRoast: (id: number) => void;
}

export const addTask = ({
    text,
    dueDate,
    dueTime,
    tasks,
    setTasks,
    handleTriggerRoast,
}: AddTaskParams) => {
    if (!text.trim() || !dueDate) return;

    // 🕒 Combine date & time properly in local time
    const [hours, minutes] = dueTime.split(":").map(Number);
    const dueDateTime = new Date(dueDate);
    dueDateTime.setHours(hours, minutes, 0, 0);

    const newTask: Task = {
        id: Date.now(),
        text,
        dueTime: dueDateTime.toISOString(),
        done: false,
    };

    setTasks([...tasks, newTask]);

    const timeUntilDue = dueDateTime.getTime() - Date.now();
    if (timeUntilDue > 0) {
        setTimeout(() => handleTriggerRoast(newTask.id), timeUntilDue);
    } else {
        console.log("Skipped roast: time already passed.");
    }

    toast.success("Task added ✨", {
        description: "Slay queen, you got this!",
        duration: 2000,
    });
};

// ✅ Cleaner removeTask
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

// ✅ Fixed triggerRoast (no unused vars, no 'any')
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

    // ✅ Use type-safe window extension instead of any
    (window as unknown as { _iframeRef?: HTMLIFrameElement })._iframeRef =
        iframe;
};
