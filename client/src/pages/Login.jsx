import React, { useRef, useState } from 'react'
import axios from '../axiosConfig'
import { Link, useNavigate } from 'react-router-dom';
import classes from "./login.module.css";
import { ClipLoader } from "react-spinners";

function Login() {
  const navigate = useNavigate()
  const emailDom = useRef()
  const passwordDom = useRef()
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false); // simplified loading

  async function handleSubmit(e) {
    e.preventDefault()

    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;

    if (!emailValue || !passwordValue) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setLoading(true); // start loader

    try {
      const { data } = await axios.post("/users/login", {
        email: emailValue,
        password: passwordValue,
      });

      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (error) {
      console.log(error?.response?.data?.msg);
    } finally {
      setLoading(false); // stop loader
    }
  }

  return (
    <section className={classes.page}>
      <form className={classes.form} onSubmit={handleSubmit}>
        {showError && (
          <div className={classes.error_msg}>
            You entered wrong email or password!!
          </div>
        )}

        <div className={classes.field}>
          <span className={classes.label}>Email</span>
          <input
            className={classes.input}
            ref={emailDom}
            type="email"
            placeholder="Email"
          />
        </div>

        <div className={classes.field}>
          <span className={classes.label}>Password</span>
          <input
            className={classes.input}
            ref={passwordDom}
            type="password"
            placeholder="Password"
          />
        </div>

        <button className={classes.button} type="submit" disabled={loading}>
          {loading ? <ClipLoader size={20} color="#fff" /> : "Login"}
        </button>

        <Link className={classes.link} to="/register">
          Create an Account and <span> Register</span> ?
        </Link>
      </form>
    </section>
  )
}

export default Login;
