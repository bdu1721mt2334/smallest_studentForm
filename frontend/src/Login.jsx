import { useNavigate } from "react-router-dom";
import auth from "./config";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
   const navigate = useNavigate();

   const[user,setUser] =useState("")
   const[pass,setPass] = useState("")

   function login(){
    signInWithEmailAndPassword(auth,user,pass).then(()=>{
      console.log("User Loged in")
      alert("Log in success full")
      navigate("/home")
    }).catch(()=>{
      console.log("Failed to log in")
      alert("Put correct email and pass")
    })
   }
   
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6  text-blue-600 text-center">Login</h1>

      <div className="flex flex-col gap-4">

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 border rounded"
          onChange={(e)=>setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded"
          onChange={(e)=>setPass(e.target.value)}
        />

        <button onClick={login} className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">
          Login
        </button>

        

      </div>
    </div>
  );
}

export default Login