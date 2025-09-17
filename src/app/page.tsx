"use client";
import { useEffect, useState } from "react";
import Button from "./components/Button";
import DescriptionInput from "./components/DescriptionInput";
import TitleInput from "./components/TitleInput";
import TaskItem from "./components/TaskItem";

interface TaskType {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [descriptionTask, setDescriptionTask] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const saveTask = () => {
    if (!taskTitle.trim()) return;

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...task, title: taskTitle, description: descriptionTask }
            : task
        )
      );
      setEditingId(null);
    } else {
      setTasks((prev) => [
        ...prev,
        { id: Date.now(), title: taskTitle, description: descriptionTask, completed: false },
      ]);
    }

    setTaskTitle("");
    setDescriptionTask("");
  };

  const onDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleCompleted = (id: number, completed: boolean) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed } : task))
    );
  };

  const startUpdate = (task: TaskType) => {
    setTaskTitle(task.title);
    setDescriptionTask(task.description);
    setEditingId(task.id);
  };

  return (
    <div className="max-w-5xl mx-auto bg-blue-50 rounded min-h-screen flex flex-col p-6 my-8">
      <h1 className="text-center text-gray-800 text-4xl">
        Welcome to To-Do website
      </h1>

      <div className="mt-6 w-1/2 mx-auto">
        <TitleInput setTaskTitle={setTaskTitle} taskTitle={taskTitle} />
      </div>

      <div className="mt-6 w-1/2 mx-auto">
        <DescriptionInput
          setDescriptionTask={setDescriptionTask}
          descriptionTask={descriptionTask}
        />
      </div>

      <div className="mt-6 w-1/2 mx-auto">
        <Button variant="create" onClick={saveTask}>
          {editingId ? "Update Task" : "Create Task"}
        </Button>
      </div>

      {tasks.length > 0 && (
        <div className="mt-8 w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-2">
          {tasks.map((t) => (
            <TaskItem
              key={t.id}
              title={t.title}
              description={t.description}
              onDelete={() => onDelete(t.id)}
              onUpdate={() => startUpdate(t)}
              setIsCompleted={(value) => handleCompleted(t.id, value)}
              isCompleted={t.completed}
            />
          ))}
        </div>
      )}
    </div>
  );
}
