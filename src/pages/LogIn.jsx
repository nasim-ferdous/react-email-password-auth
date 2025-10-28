import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../firebase/firebase.init";

const LogIn = () => {
  const [error, setError] = useState("");
  const [logIn, setLogIn] = useState(false);
  const emailRef = useRef();
  const handleLogIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log("log In", email, password);
    setError("");
    setLogIn(false);
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setLogIn(true);
        if (!result.user.emailVerified) {
          alert("varify your email");
        }
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };
  const handleForgetPassword = () => {
    const email = emailRef.current.value;
    console.log("fogoted", email);
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("check your email");
      })
      .catch();
  };
  return (
    <div className="card bg-base-100 w-full m-auto  max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Login now!</h1>
        <form onSubmit={handleLogIn}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              ref={emailRef}
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div onClick={handleForgetPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>
        {logIn && <p className="text-green-500">Successfully Logged In </p>}
        {error && <p className="text-red-500">{error}</p>}
        <p>
          New to our website? please{" "}
          <Link to={"/register"} className="text-blue-500 underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LogIn;
