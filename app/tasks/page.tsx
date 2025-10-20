"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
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

type Task = {
    id: number;
    text: string;
    dueTime: string;
    done: boolean;
};

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [text, setText] = useState("");
    const [dueDate, setDueDate] = useState<Date>();
    const [dueTime, setDueTime] = useState("12:00");
    const [dateOpen, setDateOpen] = useState(false);

    const [showDialog, setShowDialog] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState<number | null>(null);
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [answer, setAnswer] = useState("");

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
            tasks,
            setTasks,
            handleTriggerRoast,
        });
        setText("");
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

            // 🧩 Fix: typed iframe reference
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

    return (
        <div className="min-h-screen p-4 font-sans bg-gradient-to-br from-[oklch(0.9755_0.0045_258.3245)] to-[oklch(0.9341_0.0132_251.5628)] text-[oklch(0.2558_0.0433_268.0662)]">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[oklch(0.4815_0.1178_263.3758)]/20 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[oklch(0.6896_0.0714_234.0387)]/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Navigation */}
                <nav className="flex justify-between items-center mb-8">
                    <Link
                        href="/"
                        className="flex items-center space-x-2 group hover:scale-105 transition-transform duration-200"
                    >
                        <div className="text-2xl">←</div>
                        <span className="font-semibold text-[oklch(0.4815_0.1178_263.3758)]">
                            Back Home
                        </span>
                    </Link>
                    <div className="text-right bg-white/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-[oklch(0.7791_0.0156_251.1926)]">
                        <div className="text-sm text-[oklch(0.2558_0.0433_268.0662)]/70">
                            Slay Progress
                        </div>
                        <div className="font-bold text-[oklch(0.4815_0.1178_263.3758)]">
                            {completedTasks}/{totalTasks}
                        </div>
                    </div>
                </nav>

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-[oklch(0.4815_0.1178_263.3758)] to-[oklch(0.6896_0.0714_234.0387)] bg-clip-text text-transparent">
                        🔔 SLAYBELL 🔔
                    </h1>
                    <p className="text-lg italic opacity-90 mb-2">
                        Get roasted into productivity 💅
                    </p>
                    {totalTasks > 0 && (
                        <div className="max-w-md mx-auto mt-6">
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-[oklch(0.2558_0.0433_268.0662)]/70">
                                    Progress
                                </span>
                                <span className="font-semibold text-[oklch(0.4815_0.1178_263.3758)]">
                                    {Math.round(progress)}%
                                </span>
                            </div>
                            <div className="h-3 rounded-full overflow-hidden bg-[oklch(0.9202_0.0080_106.5563)] border border-[oklch(0.7791_0.0156_251.1926)]">
                                <div
                                    className="h-full bg-gradient-to-r from-[oklch(0.4815_0.1178_263.3758)] to-[oklch(0.6896_0.0714_234.0387)] transition-all duration-1000 ease-out"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Add Task Form */}
                <div className="rounded-2xl p-6 mb-8 border bg-white/80 backdrop-blur-sm border-[oklch(0.7791_0.0156_251.1926)] shadow-xl">
                    <div className="flex flex-col lg:flex-row gap-4 mb-4">
                        <div className="flex-1">
                            <Label
                                htmlFor="task-text"
                                className="px-1 mb-2 block"
                            >
                                Task Description
                            </Label>
                            <Input
                                id="task-text"
                                type="text"
                                placeholder="What needs to be slayed? 💅"
                                className="py-6 text-lg border-2 border-[oklch(0.7791_0.0156_251.1926)] focus:border-[oklch(0.4815_0.1178_263.3758)] focus:ring-2 focus:ring-[oklch(0.4815_0.1178_263.3758)]/20"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                        </div>

                        {/* Calendar + Time Picker */}
                        <div className="flex gap-4 flex-1">
                            <div className="flex flex-col gap-2 flex-1">
                                <Label htmlFor="date-picker" className="px-1">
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
                                            className="w-full justify-start text-left font-normal py-6 border-2 border-[oklch(0.7791_0.0156_251.1926)] hover:border-[oklch(0.4815_0.1178_263.3758)]"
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
                            <div className="flex flex-col gap-2 flex-1">
                                <Label htmlFor="time-picker" className="px-1">
                                    Time
                                </Label>
                                <Input
                                    type="time"
                                    id="time-picker"
                                    value={dueTime}
                                    onChange={(e) => setDueTime(e.target.value)}
                                    className="py-6 text-lg border-2 border-[oklch(0.7791_0.0156_251.1926)] focus:border-[oklch(0.4815_0.1178_263.3758)] focus:ring-2 focus:ring-[oklch(0.4815_0.1178_263.3758)]/20"
                                />
                            </div>
                        </div>
                    </div>

                    <Button
                        className="w-full py-6 text-lg font-bold bg-gradient-to-r from-[oklch(0.4815_0.1178_263.3758)] to-[oklch(0.6896_0.0714_234.0387)] hover:from-[oklch(0.6896_0.0714_234.0387)] hover:to-[oklch(0.4815_0.1178_263.3758)] text-white hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
                        onClick={handleAddTask}
                    >
                        🎯 ADD TASK
                    </Button>
                </div>

                {/* Task List */}
                <div className="space-y-4">
                    {tasks.length === 0 ? (
                        <div className="text-center py-16 rounded-2xl bg-white/50 backdrop-blur-sm border border-[oklch(0.7791_0.0156_251.1926)]">
                            <div className="text-6xl mb-4">👑</div>
                            <p className="text-xl font-semibold text-[oklch(0.2558_0.0433_268.0662)] mb-2">
                                No tasks yet, queen!
                            </p>
                            <p className="text-[oklch(0.2558_0.0433_268.0662)]/70">
                                Add your first task to get started
                            </p>
                        </div>
                    ) : (
                        tasks.map((task) => (
                            <div
                                key={task.id}
                                className={`group flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl backdrop-blur-sm border-2 transition-all duration-300 ${
                                    task.done
                                        ? "bg-[oklch(0.9202_0.0080_106.5563)] border-[oklch(0.7791_0.0156_251.1926)] opacity-70"
                                        : "bg-white border-[oklch(0.7791_0.0156_251.1926)] shadow-md hover:shadow-lg hover:scale-[1.01]"
                                } ${!task.done ? "animate-pulse" : ""}`}
                            >
                                <div className="flex-1 mb-4 sm:mb-0">
                                    <div className="flex items-center gap-3">
                                        {task.done && (
                                            <div className="text-green-500 text-xl">
                                                ✅
                                            </div>
                                        )}
                                        <span
                                            className={`text-lg font-medium ${
                                                task.done
                                                    ? "text-[oklch(0.4815_0.1178_263.3758)] line-through"
                                                    : "text-[oklch(0.2558_0.0433_268.0662)]"
                                            }`}
                                        >
                                            {task.text}
                                        </span>
                                    </div>
                                    <div
                                        className={`text-sm mt-2 flex items-center gap-2 ${
                                            task.done
                                                ? "text-[oklch(0.4815_0.1178_263.3758)]/70"
                                                : "text-[oklch(0.4815_0.1178_263.3758)]"
                                        }`}
                                    >
                                        <span>
                                            ⏰ {formatDateTime(task.dueTime)}
                                        </span>
                                        {new Date(task.dueTime) < new Date() &&
                                            !task.done && (
                                                <span className="px-2 py-1 bg-[oklch(0.5280_0.1200_357.1130)] text-white text-xs rounded-full font-bold">
                                                    OVERDUE!
                                                </span>
                                            )}
                                    </div>
                                </div>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="px-6 py-2 font-medium hover:scale-105 transition-transform duration-200"
                                    onClick={() => handleRemove(task.id)}
                                >
                                    Remove
                                </Button>
                            </div>
                        ))
                    )}
                </div>

                {/* Dialog */}
                <Dialog open={showDialog} onOpenChange={setShowDialog}>
                    <DialogContent className="bg-white border-[oklch(0.7791_0.0156_251.1926)] max-w-md">
                        <DialogHeader className="text-center">
                            <div className="text-4xl mb-2">⚡</div>
                            <DialogTitle className="text-[oklch(0.2558_0.0433_268.0662)] text-xl">
                                SOLVE TO STOP THE ROAST
                            </DialogTitle>
                            <DialogDescription className="text-[oklch(0.4815_0.1178_263.3758)] text-2xl font-bold mt-4">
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
                            />
                            <DialogFooter>
                                <Button
                                    className="w-full py-3"
                                    onClick={checkAnswer}
                                >
                                    SUBMIT
                                </Button>
                            </DialogFooter>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}
