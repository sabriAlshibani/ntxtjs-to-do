import React, { useState } from "react";
import Button from "./Button";
import { SquarePen, Trash2 } from "lucide-react";
interface TaskItemProps {
  title: string;
  description: string;
  onDelete?: () => void;
  onUpdate?: () => void;
  setIsCompleted: (value: boolean) => void;
  isCompleted: boolean;
}
const TaskItem = ({
  title,
  description,
  onDelete,
  onUpdate,
  setIsCompleted,
  isCompleted,
}: TaskItemProps) => {
  return (
    <div className="flex flex-col items-center w-full gap-4 border border-gray-400 bg-white rounded p-4">
      <div className="flex items-center justify-between gap-2">
        <h2
          className={`text-2xl font-bold text-gray-600 mb-2 ${
            isCompleted && "line-through"
          }`}
        >
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="update" onClick={onUpdate}>
            <SquarePen className="w-4 h-4" />
          </Button>
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
            className="p-4 border-gray-600 w-6 h-6"
          />
          <Button variant="delete" onClick={onDelete}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <p className="text-gray-500 mb-4">{description}</p>
    </div>
  );
};

export default TaskItem;
