import logo from "./assets/images/logo.svg"
import bgImg from "./assets/images/illustration-dashboard.png"
import { useState } from "react"
import Toastify from 'toastify-js'
import "toastify-js/src/toastify.css"
import validator from 'validator';

export default function App() {

  const [isEmail, setEmail] = useState('');
  const [error, setError] = useState('');
  const sendEmail = () => {
    if (!isEmail) {
      Toastify({
        text: "Completar todos los campos",
        duration: 3000,
        newWindow: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #f7971e, #ffd200)",
        },
      }).showToast();

      return;
    }

    if (!validator.isEmail(isEmail)) {
      setError("Por favor insertar un correo valido");
    } else {
      Toastify({
        text: "Los datos enviados correctamente.",
        duration: 3000,
        newWindow: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #00b09b, #96c93d)",
        },
      }).showToast();
    }
  }

  const currentValue = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
  }

  return (
    <>
      <div>
        <div className="container min-h-screen w-[375px] px-10 md:px0 md:w-[650px] mx-auto flex flex-col justify-center items-center overflow-hidden">
          <div className="text-center">
            <img src={logo} alt="" className="mx-auto py-10" width="70px" />
            <h1 className="text-2xl font-light text-Gray-400 md:text-5xl">We are lauching <span className="font-bold text-Blue-950">soon!</span></h1>
            <p className="py-3 mb-5">Subscribe and get notified</p>
            <div className="w-full md:flex items-center justify-center gap-5">
              <input type="text" onChange={currentValue} className={`border-2 ${error ? "border-Red-400" : "border-Blue-200"} outline-0 rounded-full py-3 px-5 w-full text-Blue-200 focus:border-Primary mb-5 md:m-0`} placeholder="Your email address..." />
              <button type="button" onClick={sendEmail} className="py-3 w-full md:w-[250px] shadow-lg px-3 text-nowrap bg-Primary text-white rounded-full cursor-pointer font-medium md:mb-0">Notify Me</button>
            </div>
            {error && <p className="text-Red-400 text-center md:text-start mb-5 italic">Please provide a valid email address</p>}
            <img src={bgImg} alt="" className="my-20" />
          </div>
          <div className="flex flex-col gap-5 justify-center text-center">
            <div className="w-full flex items-center gap-3 justify-center">
              <a href="" className="group bg-white transition border-1 w-[30px] h-[30px] flex items-center justify-center border-Blue-200 rounded-full hover:bg-Primary">
                <svg width="18" height="18" className="group-hover:fill-white" fill="#4f7df3" stroke="#4f7df3" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="" className="group bg-white transition border-1 w-[30px] h-[30px] flex items-center justify-center border-Blue-200 rounded-full hover:bg-Primary">
                <svg width="15" height="15" className="group-hover:fill-white group-hover:stroke-white" fill="#4f7df3" stroke="#4f7df3" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5 0-.278-.028-.556-.08-.83A7.72 7.72 0 0 0 23 3Z"></path>
                </svg>
              </a>
              <a href="" className="group bg-white transition border-1 w-[30px] h-[30px] flex items-center justify-center border-Blue-200 rounded-full hover:bg-Primary">
                <svg width="18" className="group-hover:stroke-white" height="18" fill="none" stroke="#4f7df3" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <path d="M17.5 6.5h.01"></path>
                </svg>
              </a>
            </div>
            <small className="text-Gray-400">© Copuright Ping. All rights reserved</small>
          </div>
        </div>

      </div>
    </>
  )
}
