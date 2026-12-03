import { useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";



function Login() {
  //const [email, setEmail] = useState("");
  //const [password, setPassword] = useState("");
  const location=useLocation();
    const[logindata,setLogindata]=useState({
      email:"",
      password:""
    })
    const navigate=useNavigate();


  
  function handlechange(e){
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
    });
  }
 const handleSubmit = async(e)=>{
    //const registerdata=location.state
    e.preventDefault();
    try{
      const response=await API.post("/api/auth/login",logindata)
      if(response.data.success===true){
          localStorage.setItem("token", response.data.token)
          const decode=jwtDecode(response.data.token)

          console.log(decode)
          if(decode.role==="admin"){
            alert("Login successful");
      navigate("/admin/dashboard",{state:response.data.user})
          }
      else{
        alert("Login successful");
      navigate("/dashboard",{state:response.data.user})
      }
      }
    }
    catch(error){
      console.log(error.response.data)
    }
  };
    
    
   
  return (
     
   
      
<div className="flex justify-center min-h-screen items-center bg-gray-100">
  
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96">
       {/*<input type="text" id="username" placeholder="Enter your name"/>
        <br />*/}
          <h1 className="text-3xl font-bold text-600 text-center mb-6">
                    Login
                </h1>
<label htmlFor="name" className="text-lg font-semibold">Name :</label>
        <input type="text" id="email" placeholder="Enter your email" className="w-full border p-2 rounded mb-2" name="email"  
          onChange={handlechange}
          required/>
        <br />
<label htmlFor="password" className="text-lg font-semibold">Password :</label>
        <input type="password" required id="password" placeholder="Enter your password" className="w-full border p-2 rounded mb-2" name="password" 
          onChange={handlechange}/>
        <br />

        <button type="submit" className="w-full bg-pink-600 text-white text-lg font-semibold p-2 rounded hover:bg-pink-700">Submit</button>

        {/*<button type="button" onClick={print}>nSubmit</button>*/}
      </form>
    </div>
   
  
    
  );
}

export default Login;