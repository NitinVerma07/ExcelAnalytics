import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-500 via-sky-200 to-blue-100 p-4">
    <div className="w-full max-w-xl bg-white/40 backdrop-blur-sm p-10 rounded-3xl shadow-2xl flex flex-col items-center">
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/file-type-xls/file-type-xls-original.svg"
        alt="Excel Logo"
        className="w-20 mb-4"
        draggable={false}
      />
      <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text mb-2 drop-shadow">
        Excel Analytics
      </h1>
      <p className="text-lg md:text-xl text-gray-700 text-center mb-6 font-medium">
        Upload, analyze, and visualize your Excel data.<br />
        <span className="text-blue-700 font-bold">Smart charts</span>, secure storage, instant insights.
      </p>
      
      <div className="flex gap-4">
        <Link
          to="/register"
          className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-bold shadow transition"
        >
          Get Started
        </Link>
        <Link
          to="/login"
          className="bg-white text-blue-700 border border-blue-700 px-7 py-3 rounded-xl font-semibold shadow hover:bg-blue-50 hover:text-blue-900 transition"
        >
          Login
        </Link>
      </div>
    </div>
    <span className="mt-10 text-gray-400 text-xs">
      &copy; {new Date().getFullYear()} Excel Analytics. All rights reserved.
    </span>
  </div>
);

export default Home;
