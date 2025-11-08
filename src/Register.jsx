import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Register() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, watch } = useForm();

    const passwordValue = watch("password");

  const onSubmit = (data) => {
    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser && existingUser.email === data.email) {
        alert("User already registered. Please Login.");
        navigate("/"); 
        return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    alert("Registration Successful");
    navigate("/"); // go to login
};


    return (
        <div className="page">
            <form className="form-box" onSubmit={handleSubmit(onSubmit)}>
                <h2 style={{ textAlign: "center" }}>Register</h2>

                <label>Name:</label>
                <input {...register("name", { required: "Name is required" })} placeholder="Enter Name" />
                {errors.name && <p className="error">{errors.name.message}</p>}

                <label>Email:</label>
                <input {...register("email", { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid Email" } })} placeholder="Enter Email" />
                {errors.email && <p className="error">{errors.email.message}</p>}

                <label>Mobile Number:</label>
                <input {...register("mobile", { required: "Mobile is required", pattern: { value: /^[0-9]{10}$/, message: "Mobile must be 10 digits" } })} placeholder="Enter Mobile" />
                {errors.mobile && <p className="error">{errors.mobile.message}</p>}

                <label>Pincode:</label>
                <input {...register("pincode", { required: "Pincode is required", pattern: { value: /^(?!.*(\d)\1{5})\d{6}$/, message: "Invalid Pincode (cannot have all numbers same, must be 6 digits)"  } })} placeholder="Enter Pincode" />
                {errors.pincode && <p className="error">{errors.pincode.message}</p>}

                <label>Password:</label>
                <input type="password" {...register("password", { required: "Password is required", minLength: { value:8, message: " Min 8 chars" } })} placeholder="Password" />
                {errors.password && <p className="error">{errors.password.message}</p>}

                <label>Confirm Password:</label>
                <input type="password" {...register("confirmPassword", { required: "Confirm Password is required", validate: value => value === passwordValue || "Passwords do not match" })} placeholder="Confirm Password" />
                {errors.confirmPassword && <p className="error">{errors.confirmPassword.message}</p>}

                <button className="btn" type="submit">Register</button>
                <div className="signup-row">
                    <h5>Have an account?</h5>
                    <button type="button" className="link-btn" onClick={() => navigate("/")}>
                        Log in
                    </button>
                </div>



            </form>
        </div>
    );
}
