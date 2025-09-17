import React from "react";
interface ButtonProps {
  children: React.ReactNode;
  onClick?:()=> void;
  variant:"create" | "delete" | "update";
  classNaeme?:string;
}
const Button = ({ children,onClick,variant,classNaeme }: ButtonProps) => {
  const variants = {
    create: "py-2 px-4 bg-gray-800 text-white/90 font-semibold text-md w-full mx-auto rounded hover:bg-gray-700 hover:text-white transition duration-200 cursor-pointer",
    delete: "py-1 px-2 bg-red-600 text-white/90 font-semibold text-md  mx-auto rounded hover:bg-red-500 hover:text-white transition duration-200 cursor-pointer",
    update: "py-1 px-2 bg-blue-600 text-white/90 font-semibold text-md  mx-auto rounded hover:bg-blue-500 hover:text-white transition duration-200 cursor-pointer",
  }
  return (
    <button 
    className={`${variants[variant]} ${classNaeme}`}
    onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
