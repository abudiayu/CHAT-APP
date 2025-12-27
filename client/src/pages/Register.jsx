import React from 'react'
import axios from '../axiosConfig'
import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import classes from "./register.module.css"

function Register() {
  const navigate = useNavigate()
  const userNameDom = useRef()
  const fristNameDom = useRef()
  const lastNameDom = useRef()
  const emailDom = useRef()
  const passwordDom = useRef()

  async function handleSubmit(e) {
    e.preventDefault()

    const usernameValue = userNameDom.current.value
    const fristnameValue = fristNameDom.current.value
    const lastnameValue = lastNameDom.current.value
    const emailValue = emailDom.current.value
    const passwordValue = passwordDom.current.value

    if (
      !usernameValue ||
      !fristnameValue ||
      !lastnameValue ||
      !emailValue ||
      !passwordValue
    ) {
      alert("Please fill all required information")
      return
    }

    try {
      await axios.post("/users/register", {
        username: usernameValue,
        fristname: fristnameValue,
        lastname: lastnameValue,
        email: emailValue,
        password: passwordValue,
      })

      navigate("/login")
    } catch (error) {
      alert("Registration failed")
    }
  }

  return (
    <section className={classes.page}>
     
      <form className={classes.form} onSubmit={handleSubmit}>
         <h2 className={classes.title}>Register</h2>

        <div className={classes.field}>
          <span className={classes.label}>User Name</span>
          <input
            className={classes.input}
            ref={userNameDom}
            type="text"
            placeholder="Username"
          />
        </div>

        <div className={classes.field}>
          <span className={classes.label}>First Name</span>
          <input
            className={classes.input}
            ref={fristNameDom}
            type="text"
            placeholder="First Name"
          />
        </div>

        <div className={classes.field}>
          <span className={classes.label}>Last Name</span>
          <input
            className={classes.input}
            ref={lastNameDom}
            type="text"
            placeholder="Last Name"
          />
        </div>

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
          Register
        </button>
        <Link className={classes.link} to="/login">
          Have account Login
        </Link>
      </form>

      
    </section>
  )
}

export default Register;
