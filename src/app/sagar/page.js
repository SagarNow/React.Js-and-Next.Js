"use client";

import { motion } from "framer-motion";

const name = "SAGAR".split(""); // ["S","A","G","A","R"]

export default function AnimatedName() {
  return (
    <div className="flex h-screen items-center justify-center gap-4 bg-gray-900">
      
      {name.map((letter, i) => (
        <motion.div
          key={i}
          initial={{ y: 50, opacity: 0 }}      // start below and invisible
          animate={{ y: 0, opacity: 1 }}       // move up and visible
          transition={{ delay: i * 0.2, duration: 0.8, ease: "easeOut" }} // stagger
          
          className=" hover:scale-110 duration-75 w-16 h-16 bg-blue-500 rounded-lg shadow-lg flex items-center justify-center text-white text-2xl font-bold cursor-pointer"
        >
          {letter}
        </motion.div>
      ))}
    </div>
  );
}
