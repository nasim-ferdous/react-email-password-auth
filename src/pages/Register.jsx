import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    const name = event.target.name.value;
    const photo = event.target.photo.value;
    console.log("clicked", email, password, terms, name, photo);
    // const lengthRegex = /^.{6,}$/;
    // const caseRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    // const specialRegex = /^(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>?/\\|`~]).{6,}$/;
    // if (!lengthRegex.test(password)) {
    //   setError("password should be at least 6 characters");
    //   return;
    // } else if (!caseRegex.test(password)) {
    //   setError(
    //     "password should have at-least one upper case and one lower case character"
    //   );
    //   return;
    // } else if (!specialRegex.test(password)) {
    //   setError(
    //     'Password must include at least one special character (e.g., @, #, $, %, !)."'
    //   );
    //   return;
    // }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>?/\\|`~]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 6 characters long, include one uppercase letter, one lowercase letter, and one special character (e.g., @, #, $, %, !)."
      );
      return;
    }
    if (!terms) {
      setError("please accept our terms and conditions");
      return;
    }

    // reset state : Error OR success
    setError("");
    setSuccess(false);
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
        event.target.reset();

        const profile = {
          displayName: name,
          photoURL: photo,
        };
        updateProfile(result.user, profile);
        // send verification email
        sendEmailVerification(result.user).then(() => {
          alert("please log in with your email and varify it");
        });
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };
  const handleShowPassword = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register Now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleFormSubmit}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Name"
                />
                <label className="label">Photo Url</label>
                <input
                  type="url"
                  name="photo"
                  className="input"
                  placeholder="Photo Url"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleShowPassword}
                    className="btn btn-xs absolute top-2 right-5"
                  >
                    {showPassword ? (
                      <LuEyeClosed></LuEyeClosed>
                    ) : (
                      <FaEye></FaEye>
                    )}
                  </button>
                </div>
                <div>
                  <label className="label">
                    <input type="checkbox" name="terms" className="checkbox" />
                    Accept Our terms and conditions
                  </label>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500"> Registered Successfully</p>
              )}
              {error && <p className="text-red-500">{error}</p>}
            </form>
            <p>
              Already have an account? please{" "}
              <Link to={"/login"} className="text-blue-500 underline">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
