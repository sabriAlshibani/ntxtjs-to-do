"use client";

interface TitleInputProps {
  setTaskTitle: (value: string) => void;
  taskTitle: string;
}
const TitleInput = ({ setTaskTitle, taskTitle}: TitleInputProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label
        htmlFor="titleInput"
        className="text-center font-semibold text-md text-gray-500"
      >
        Enter a title
      </label>
      <input
        type="text"
        id="titleInput"
        placeholder="Go shopping"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        className="w-full focus:outline-0 border border-gray-300 py-2 px-4 focus:border-gray-500 rounded text-md text-gray-400"
      />
    </div>
  );
};

export default TitleInput;
