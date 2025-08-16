import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import validator from "validator";

export const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      if (!validator.isEmail(data.email)) {
        toast.error("Please enter a valid email.");
        return;
      }
      if (data.password.length < 6) {
        toast.error("Password must be at least 6 characters.");
        return;
      }
      const response = await axios.post("/api/auth/register", data);
      if (response.status === 201) {
        toast.success("Registration successful! Please login.");
        navigate("/login");
      }
    } catch (err) {
      toast.error(err.response?.data?.message ?? "Registration failed, try again.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-bl from-blue-100 via-indigo-50 to-white px-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 md:p-14">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Create Your Free Account</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="username" className="block mb-2 font-semibold text-gray-700">
              Username
            </label>
            <input
              id="username"
              {...register("username", { required: "Username is required." })}
              placeholder="john_doe"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoComplete="username"
            />
            <p className="text-red-600 mt-1 text-sm">{errors.username?.message}</p>
          </div>

          <div>
            <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">
              Email
            </label>
            <input
              id="email"
              {...register("email", {
                required: "Email is required.",
                validate: (v) => validator.isEmail(v) || "Invalid email address.",
              })}
              type="email"
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoComplete="email"
            />
            <p className="text-red-600 mt-1 text-sm">{errors.email?.message}</p>
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 font-semibold text-gray-700">
              Password
            </label>
            <input
              id="password"
              {...register("password", {
                required: "Password is required.",
                minLength: { value: 6, message: "Minimum 6 characters." },
              })}
              type="password"
              placeholder="At least 6 characters"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoComplete="new-password"
            />
            <p className="text-red-600 mt-1 text-sm">{errors.password?.message}</p>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            Register
          </button>
        </form>
        <p className="mt-8 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};
