import { RefObject } from "react";

interface DescriptionInputProps {
  setDescriptionTask:(value:string)=> void;
  descriptionTask:string;
}
const DescriptionInput = ({setDescriptionTask,descriptionTask}:DescriptionInputProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label
        htmlFor="titleInput"
        className="text-center font-semibold text-md text-gray-500"
      >
        Enter the description
      </label>
      <textarea
        id="titleInput"
        cols={4}
        placeholder="Lorem ipsum dolor sit amet consectetur, adipisicing elit."
        value={descriptionTask}
        className="w-full resize-none focus:outline-0 border border-gray-300 py-2 px-4 focus:border-gray-500 rounded text-md text-gray-400"
      onChange={(e)=> setDescriptionTask(e.target.value)}
      />

    </div>
  )
}

export default DescriptionInput
