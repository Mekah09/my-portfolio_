// import React from 'react'
import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const regexPhone = /^(\+?234|0)(70|80|81|90|91)\d{8}$/;
  const [phoneErr, setPhoneErr] = useState("");
  const [EmailErr, setEmailErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault()
    if (regexPhone.test(phone)) {
      setPhoneErr("Valid phone number");
      // console.log("Valid phone number");

    } else if (phone == "") {
      setPhoneErr("This phone number field is required")
      // console.log("This phone number field is required");
    } else {
      setPhoneErr("Invalid phone number")
      // console.log("Invalid phone number");
    }

    const newUser = { name, email, phone, password };

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    // localStorage.setItem("email", JSON.stringify({ name, email, phone, password }));
    // Example: pass a custom key to localStorage
    // "email"

    // localStorage.setItem("email");
    console.log(name, email);
    if (email == "") {
      setEmailErr("This field is required")
      // console.log(emailErr, "This field is required");
    } else if (!email.includes("@") || !email.includes(".") || email.indexOf("@") === -1 || email.indexOf(".") === -1 || email.indexOf("@") > email.lastIndexOf(".")) {
      setEmailErr("Email address is invalid")
      // console.log(emailErr, "Email address is invalid");
    }
    if (password == "") {
      setPasswordErr("This field is required")
    } else if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/.test(password)) {
      setPasswordErr("Password must be at least 8 characters long, contain at least one uppercase letter, one number, and one special character")
    }
  }
  return (
    <>

      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div
          className="my-10 sm:mx-auto sm:w-full sm:max-w-sm"
        >
          <h1 className="text-white text-center my-5 text-xl">Registration form</h1>
          <form className="space-y-6">

            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Full name
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  // required
                  autoComplete="name"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                // placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>

              <div className="mt-2">
                <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                  Phone number
                </label>
                <span className="text-red-500 text-sm">{phoneErr}</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <span className="text-red-500">{EmailErr}</span>
              <div className="mt-2">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Password
              </label>
              <span className="text-red-500">{passwordErr}</span>

              <div className="mt-2">
                <input
                  type="text"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  // required
                  // autoComplete="current-password"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                // placeholder='Enter your password'
                />
              </div>
            </div>

            <div>
              <button className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={handleSubmit}>
                Login
              </button>

            </div>
          </form>
        </div>

      </div>
    </>
  )

}

export default Form;
// https://tailwindui.com/components/application-ui/forms/sign-in-forms