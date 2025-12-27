import React, { useRef } from 'react'
import axios from '../axiosConfig'
import { Link, useNavigate } from 'react-router-dom';
import classes from "./login.module.css";

function Login() {
  const navigate = useNavigate()
  const emailDom = useRef()
  const passwordDom = useRef()

  async function handleSubmit(e) {
    e.preventDefault()

    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;

    if (!emailValue || !passwordValue) {
      alert("Please fill all required information");
      return;
    }

    try {
      const { data } = await axios.post("/users/login", {
        email: emailValue,
        password: passwordValue,
      });

      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (error) {
      alert(error?.response?.data?.msg);
    }
  }

  return (
    <section className={classes.page}>
      <form className={classes.form} onSubmit={handleSubmit}>
        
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

        <button className={classes.button} type="submit">
          Login
        </button>
        <Link className={classes.link} to="/register">
          Create an Account and Register
        </Link>        
      </form>


    </section>
  )
}

export default Login;
