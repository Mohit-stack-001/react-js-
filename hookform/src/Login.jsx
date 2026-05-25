import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./App.css";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const user = JSON.parse(localStorage.getItem("Users"));

    if (
      user &&
      user.email === data.email &&
      user.password === data.password
    ) {
      toast.success("Login Successful ✅");
      navigate("/");
    } else {
      toast.error("Invalid credentials ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: true })}
            />
            {errors.email && <p className="error">Email is required</p>}
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
            />
            {errors.password && <p className="error">Password is required</p>}
          </div>

          <button>Login</button>
        </form>

        <p className="bottom-text">
          Don’t have an account? <Link to="/">Signup</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;