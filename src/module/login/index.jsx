import Button from '../../components/button';
import { useState } from 'react';
import { toast } from 'react-toastify';
const initialInfo = {
  email: "",
  password: "",
  tnc: false,
};
function Login() {
  const [userInfo, setuserInfo] = useState(initialInfo);
  const [error, seterror] = useState({});

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setuserInfo({ ...userInfo, [name]: name === "tnc" ? checked : value });
    seterror({ ...error, [name]: "" });
  };

  const isValidete = () => {
    let formIsValid = true;
    let err = {};

   
    if (!userInfo.email || userInfo.email.trim() === "") {
      formIsValid = false;
      err.email = "* please enter the email address";
    }
    if (!userInfo.password || userInfo.password.trim() === "") {
      formIsValid = false;
      err.password = "* please enter the password";
    }
    seterror(err);
    return formIsValid;
  };

  const handleSubmit = () => {
    if (isValidete()) {
      const user = JSON.parse(localStorage.getItem("user")) || [];
    
    const existingUser = user.find((user) => userInfo.email.trim().toLowerCase() === user.email.trim().toLowerCase());
  
       if (!existingUser) {
        toast.error("user not found");
        return;
      }
      
      if(existingUser.password !== userInfo.password){
        toast.error("password incorrect");
        return;
    }

    toast.success("login successful");
    
    setuserInfo(initialInfo)
  }
  };
  return (
    <div className="">
      <div className=" bg-amber-300 max-w-[30%] p-10 mx-auto my-10 rounded-3xl ">
        
        <div className="my-2 text-lg flex flex-wrap gap-5">
          <label htmlFor="email" />
          email :{" "}
          {error.email && (
            <span className="text-[14px] text-red-700">{error.email}</span>
          )}
          <input
            type="email"
            className="border rounded-2xl px-2"
            name="email"
            value={userInfo.email}
            onChange={handleChange}
          />
        </div>

        <div className="my-3 text-lg flex flex-wrap gap-5">
          <label htmlFor="password" />
          password :
          {error.password && (
            <span className="text-[14px] text-red-700">{error.password}</span>
          )}
          <input
            type="password"
            className="border rounded-2xl px-2"
            name="password"
            value={userInfo.password}
            onChange={handleChange}
          />
        </div>

       
        <div className="my-3 flex gap-2 text-lg  ">
          <input
            type="checkbox"
            className=""
            name="tnc"
            checked={userInfo.tnc}
            onChange={handleChange}
          />
          <span>Remember Me</span>
        </div>

        <Button onclick={handleSubmit} buttonName={"Login"}></Button>
      </div>
    </div>
  )}


export default Login