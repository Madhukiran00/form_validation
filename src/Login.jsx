import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Login() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const onSubmit = (data) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/register");
            return;
        }

        if (data.email === user.email && data.password === user.password) {
            alert("Login Successful");
            navigate("/dashboard");
        } else {
            alert("Invalid Email or Password");
        }
    };

    return (
        <div className="page">
            <form className="form-box" onSubmit={handleSubmit(onSubmit)}>
                <h2 style={{ textAlign: "center" }}>Login</h2>

                <label>Email:</label>
                <input {...register("email")} placeholder="Enter Email" />

                <label>Password:</label>
                <input type="password" {...register("password")} placeholder="Enter Password" />

                <button className="btn" type="submit">Login</button>
                <div className="signup-row">
                    <h5>Don't have an account?</h5>
                    <button type="button" className="link-btn" onClick={() => navigate("/register")}>
                        Sign up
                    </button>
                </div>

            </form>
        </div>
    );
}
