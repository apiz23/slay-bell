"use client";

import { useState, useEffect, useCallback } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { CalendarIcon } from "lucide-react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { addTask, removeTask, triggerRoast } from "./action";
import { Task } from "@/lib/type";
import {
    Select,
    SelectItem,
    SelectContent,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/navbar";

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [text, setText] = useState("");
    const [dueDate, setDueDate] = useState<Date>();
    const [dueTime, setDueTime] = useState("12:00");
    const [dateOpen, setDateOpen] = useState(false);
    const [category, setCategory] = useState("");

    const [showDialog, setShowDialog] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState<number | null>(null);
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [answer, setAnswer] = useState("");

    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const getTimeRemaining = (due: string) => {
        const diff = new Date(due).getTime() - now;
        if (diff <= 0) return "Expired 💀";
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        return `${hours}h ${minutes}m ${seconds}s`;
    };

    const handleTriggerRoast = useCallback(
        (taskId: number) => {
            triggerRoast({ taskId, setTasks });
            setCurrentTaskId(taskId);
            setA(Math.floor(Math.random() * 10 + 1));
            setB(Math.floor(Math.random() * 10 + 1));
            setShowDialog(true);
        },
        [setTasks]
    );

    useEffect(() => {
        const saved = localStorage.getItem("tasks");
        if (saved) {
            try {
                const parsedTasks: Task[] = JSON.parse(saved);
                setTasks(parsedTasks);

                parsedTasks.forEach((task: Task) => {
                    if (!task.done) {
                        const timeUntilDue =
                            new Date(task.dueTime).getTime() - Date.now();
                        if (timeUntilDue > 0) {
                            setTimeout(
                                () => handleTriggerRoast(task.id),
                                timeUntilDue
                            );
                        } else {
                            handleTriggerRoast(task.id);
                        }
                    }
                });
            } catch (error) {
                console.error("Error loading tasks:", error);
                toast.error("Failed to load tasks from storage");
            }
        }
    }, [handleTriggerRoast]);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = () => {
        addTask({
            text,
            dueDate,
            dueTime,
            category,
            tasks,
            setTasks,
            handleTriggerRoast,
        });
        setText("");
        setCategory("");
        setDueDate(undefined);
        setDueTime("12:00");
    };

    const handleRemove = (id: number) => {
        removeTask({ id, tasks, setTasks });
    };

    const checkAnswer = () => {
        if (parseInt(answer) === a + b && currentTaskId !== null) {
            setShowDialog(false);
            setAnswer("");

            const iframe = (
                window as unknown as { _iframeRef?: HTMLIFrameElement }
            )._iframeRef;
            if (iframe && iframe instanceof HTMLIFrameElement) {
                document.body.removeChild(iframe);
            }

            toast.success("Correct! 🎉", {
                description: "You survived the roast! Task completed.",
                duration: 3000,
            });

            if ("speechSynthesis" in window) {
                const msg = new SpeechSynthesisUtterance(
                    "Slay! You survived the roast!"
                );
                window.speechSynthesis.speak(msg);
            }
        } else {
            setAnswer("");
            setA(Math.floor(Math.random() * 10 + 1));
            setB(Math.floor(Math.random() * 10 + 1));

            toast.error("Wrong answer! 😅", {
                description: "Try again, bestie! You got this!",
                duration: 2000,
            });

            const wrongRoasts = [
                "Nope, try again bestie",
                "Math is hard, we get it",
                "👀 really?",
            ];
            const roast =
                wrongRoasts[Math.floor(Math.random() * wrongRoasts.length)];
            if ("speechSynthesis" in window) {
                const msg = new SpeechSynthesisUtterance(roast);
                window.speechSynthesis.speak(msg);
            }
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleAddTask();
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString(undefined, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const completedTasks = tasks.filter((t) => t.done).length;
    const totalTasks = tasks.length;
    const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    const categories = [
        { value: "Work", label: "💼 Work" },
        { value: "Study", label: "📚 Study" },
        { value: "Personal", label: "💅 Personal" },
        { value: "Fitness", label: "🏋️‍♀️ Fitness" },
        { value: "Health", label: "❤️ Health" },
        { value: "Social", label: "👥 Social" },
        { value: "Creative", label: "🎨 Creative" },
        { value: "Chores", label: "🧹 Chores" },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="pt-32 pb-8">
                <div className="fixed inset-0 overflow-hidden -z-10">
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-chart-2/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
                </div>

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                            🔔 SLAYBELL
                        </h1>
                        <p className="text-lg text-muted-foreground mb-6">
                            Get roasted into productivity 💅
                        </p>

                        {/* Progress Section */}
                        {totalTasks > 0 && (
                            <div className="max-w-md mx-auto">
                                <div className="flex justify-between items-center text-sm mb-3">
                                    <span className="text-muted-foreground">
                                        Progress
                                    </span>
                                    <span className="font-semibold text-primary">
                                        {completedTasks}/{totalTasks} (
                                        {Math.round(progress)}%)
                                    </span>
                                </div>
                                <div className="h-2 rounded-full overflow-hidden bg-muted">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary to-chart-2 transition-all duration-1000 ease-out"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Add Task Form */}
                    <div className="rounded-xl p-6 mb-8 border bg-card/50 backdrop-blur-sm border-border shadow-sm">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                            {/* Task Description */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="task-text"
                                    className="text-sm font-medium"
                                >
                                    Task Description
                                </Label>
                                <Input
                                    id="task-text"
                                    type="text"
                                    placeholder="What needs to be slayed? 💅"
                                    className="h-12 text-base border-input"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                />
                            </div>

                            {/* Category */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="task-category"
                                    className="text-sm font-medium"
                                >
                                    Category
                                </Label>
                                <Select
                                    value={category}
                                    onValueChange={setCategory}
                                >
                                    <SelectTrigger
                                        id="task-category"
                                        className="h-12 text-base border-input"
                                    >
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-popover border-border">
                                        {categories.map((cat) => (
                                            <SelectItem
                                                key={cat.value}
                                                value={cat.value}
                                                className="text-base"
                                            >
                                                {cat.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="date-picker"
                                    className="text-sm font-medium"
                                >
                                    Date
                                </Label>
                                <Popover
                                    open={dateOpen}
                                    onOpenChange={setDateOpen}
                                >
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            id="date-picker"
                                            className="w-full h-12 justify-start text-left font-normal border-input"
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {dueDate ? (
                                                format(dueDate, "PPP")
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent
                                        className="w-auto p-0"
                                        align="start"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={dueDate}
                                            onSelect={(date) => {
                                                setDueDate(date);
                                                setDateOpen(false);
                                            }}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="time-picker"
                                    className="text-sm font-medium"
                                >
                                    Time
                                </Label>
                                <Input
                                    type="time"
                                    id="time-picker"
                                    value={dueTime}
                                    onChange={(e) => setDueTime(e.target.value)}
                                    className="h-12 text-base border-input"
                                />
                            </div>
                        </div>

                        <Button
                            className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-chart-2 hover:from-chart-2 hover:to-primary text-primary-foreground transition-all duration-200"
                            onClick={handleAddTask}
                        >
                            🎯 ADD TASK
                        </Button>
                    </div>

                    {/* Task List */}
                    <div className="space-y-3">
                        {tasks.length === 0 ? (
                            <div className="text-center py-12 rounded-xl bg-card/30 border border-border">
                                <div className="text-4xl mb-3">👑</div>
                                <p className="text-lg font-semibold text-foreground mb-2">
                                    No tasks yet, queen!
                                </p>
                                <p className="text-muted-foreground">
                                    Add your first task to get started
                                </p>
                            </div>
                        ) : (
                            tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className={`group flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                                        task.done
                                            ? "bg-muted/50 border-border opacity-60"
                                            : "bg-card border-border hover:shadow-sm hover:border-primary/20"
                                    } ${!task.done ? "animate-pulse" : ""}`}
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-2">
                                            {task.done && (
                                                <div className="text-green-500 text-lg flex-shrink-0">
                                                    ✅
                                                </div>
                                            )}
                                            <span
                                                className={`text-base font-medium truncate ${
                                                    task.done
                                                        ? "text-muted-foreground line-through"
                                                        : "text-foreground"
                                                }`}
                                            >
                                                {task.text}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3 flex-wrap">
                                            {task.category && (
                                                <span className="inline-flex items-center px-2 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                                                    {task.category}
                                                </span>
                                            )}

                                            <span className="text-sm text-muted-foreground">
                                                ⏰{" "}
                                                {formatDateTime(task.dueTime)}
                                            </span>

                                            <span className="text-xs text-muted-foreground">
                                                🕒{" "}
                                                {getTimeRemaining(task.dueTime)}
                                            </span>

                                            {new Date(task.dueTime) <
                                                new Date() &&
                                                !task.done && (
                                                    <span className="px-2 py-1 bg-destructive text-destructive-foreground text-xs rounded-full font-bold">
                                                        OVERDUE!
                                                    </span>
                                                )}
                                        </div>
                                    </div>

                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="ml-4 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                        onClick={() => handleRemove(task.id)}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Stats */}
                    {tasks.length > 0 && (
                        <div className="mt-8 text-center">
                            <div className="inline-flex items-center gap-2 bg-card/30 rounded-lg px-4 py-2 border border-border">
                                <span className="text-sm text-muted-foreground">
                                    Slaying it!
                                </span>
                                <span className="text-sm font-semibold text-primary">
                                    {completedTasks} of {totalTasks} tasks
                                    completed 💪
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Dialog */}
            <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogContent className="bg-card border-border max-w-md">
                    <DialogHeader className="text-center">
                        <div className="text-3xl mb-2">⚡</div>
                        <DialogTitle className="text-foreground text-lg">
                            SOLVE TO STOP THE ROAST
                        </DialogTitle>
                        <DialogDescription className="text-chart-2 text-xl font-bold mt-3">
                            What is {a} + {b}?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <Input
                            type="number"
                            placeholder="Your answer..."
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") checkAnswer();
                            }}
                            className="text-center text-base h-12"
                        />
                        <DialogFooter>
                            <Button
                                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-chart-2 text-primary-foreground"
                                onClick={checkAnswer}
                            >
                                SUBMIT ANSWER
                            </Button>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
