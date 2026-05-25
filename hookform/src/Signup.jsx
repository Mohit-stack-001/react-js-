import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./App.css";

const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const Info={
      fullname:data.fullname,
      email:data.email,
      password:data.password,
    }
      console.log(data);
    localStorage.setItem("Users", JSON.stringify(data));
    toast.success("Signup Successful ✅");
    reset();
    navigate("/login");
  };


  return (
    <div className="container">
      <div className="card">
        <h2>Signup</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
         
          
          <div className="form-group">
            <input
              type="text"
              placeholder="Full Name"
              {...register("fullname", { required: true })}
            />
            {errors.fullname && <p className="error">Name is required</p>}
          </div>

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

          <button>Signup</button>
        </form>

        <p className="bottom-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;