import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { UserContext } from "./UserContext";
import { GoogleLogin } from "@react-oauth/google";

export const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("/api/auth/login", data);
      login(response.data.user);
      localStorage.setItem("token", response.data.token);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message ?? "Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-100 via-blue-50 to-blue-200">
      <div className="w-full max-w-sm bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center tracking-wide">
          Login to <span className="text-blue-900">Excel Analytics</span>
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input
              {...register("email", { required: "Email is required." })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:outline-blue-400 text-gray-800"
              autoFocus
              placeholder="Email address"
              autoComplete="email"
              type="email"
            />
            {errors.email && (
              <span className="text-red-600 text-sm">{errors.email.message}</span>
            )}
          </div>
          <div>
            <input
              {...register("password", { required: "Password is required." })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:outline-blue-400 text-gray-800"
              placeholder="Password"
              autoComplete="current-password"
              type="password"
            />
            {errors.password && (
              <span className="text-red-600 text-sm">{errors.password.message}</span>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl shadow transition mb-1"
          >
            Login
          </button>
        </form>
        <div className="my-4 flex items-center justify-center text-gray-500 gap-2">
          <div className="bg-gray-300 h-px w-14"></div>
          <span className="text-xs">or</span>
          <div className="bg-gray-300 h-px w-14"></div>
        </div>
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={() => toast.success("Google login success!")}
            onError={() => toast.error("Google login failed")}
          />
        </div>
        <div className="mt-5 flex flex-col gap-2 text-sm text-center">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">Forgot Password?</Link>
          <span>
            Don&apos;t have an account?
            <Link
              to="/register"
              className="ml-1 text-blue-700 font-semibold hover:underline"
            >
              Register
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};
