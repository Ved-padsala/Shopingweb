import { useState } from "react";
import { toast } from "react-toastify";
import Button from "../../components/button";
const initialInfo = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  gender: "",
  confirmpassword: "",
  tnc: false,
};
function RegisterPage() {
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

    if (!userInfo.firstName || userInfo.firstName.trim() === "") {
      formIsValid = false;
      err.firstName = "*please enter the first name";
    }
    if (!userInfo.lastName || userInfo.lastName.trim() === "") {
      formIsValid = false;
      err.lastName = "*please enter the last name";
    }
    if (!userInfo.email || userInfo.email.trim() === "") {
      formIsValid = false;
      err.email = "*please enter the email address";
    }
    if (!userInfo.gender) {
      formIsValid = false;
      err.gender = "*please select gender";
    }
    if (!userInfo.password || userInfo.password.trim() === "") {
      formIsValid = false;
      err.password = "*please enter the password";
    }
    if (!userInfo.confirmpassword || userInfo.confirmpassword.trim() === "") {
      formIsValid = false;
      err.confirmpassword = "*please enter the confirm password";
    }
    if (userInfo.password !== userInfo.confirmpassword) {
      formIsValid = false;
      err.confirmpassword = "* password and confirm password should be same ";
    }
    if (!userInfo.tnc){
      formIsValid = false;
      err.tnc = "* please accept the terms and conditions";
    }
    seterror(err);
    return formIsValid;
  };

  const handleSubmit = () => {
    if (isValidete()) {

     const existingUser = JSON.parse(
      localStorage.getItem("user") 
     ) || [];

     existingUser.push(userInfo);


      localStorage.setItem("user", JSON.stringify(existingUser));
      toast.success("user successfully registered!");
      setuserInfo(initialInfo);
    }
  };
  return (
    <div className="">
      <div className=" bg-amber-300 max-w-[40%] p-10 mx-auto my-10 rounded-3xl ">
        <div className="my-2 text-lg">
          <label htmlFor="firstName"  />
          First Name :{" "}
          {error.firstName && (
            <span className="text-[14px] text-red-700">{error.firstName}</span>
          )}
          <input
            type="text"
            className="border rounded-2xl px-2"
            name="firstName"
            value={userInfo.firstName}
            onChange={handleChange}
          />
        </div>

        <div className="my-2 text-lg">
          <label htmlFor="lastName" />
          Last Name :{" "}
          {error.lastName && (
            <span className="text-[14px] text-red-700">{error.lastName}</span>
          )}
          <input
            type="text"
            className="border rounded-2xl px-2"
            name="lastName"
            value={userInfo.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="flex gap-1 text-lg">
          <label htmlFor="gender">
            Gender :{" "}
            {error.gender && (
              <span className="text-[14px] text-red-700">{error.gender}</span>
            )}
          </label>
          <div className="flex gap-1.25 ">
            <div className="flex gap-1 text-lg">
              <label htmlFor="gender">Male</label>

              <input
                type="radio"
                className=""
                name="gender"
                value="Male"
                checked={userInfo.gender === "Male"}
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-1 text-lg">
              <label htmlFor="gender">female</label>
              <input
                type="radio"
                className=""
                name="gender"
                value="female"
                checked={userInfo.gender === "female"}
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-1 text-lg">
              <label htmlFor="gender">Others</label>
              <input
                type="radio"
                className=""
                name="gender"
                value="Others"
                checked={userInfo.gender === "Others"}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="my-2 text-lg">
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

        <div className="my-2 text-lg">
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

        <div className="my-2 text-lg">
          <label htmlFor="confirmpassword" />
          confirm password :{" "}
          {error.confirmpassword && (
            <span className="text-[14px] text-red-700">{error.confirmpassword}</span>
          )}
          <input
            type="password"
            className="border rounded-2xl px-2"
            name="confirmpassword"
            value={userInfo.confirmpassword}
            onChange={handleChange}
          />
        </div>

        <div className="my-2 flex gap-2 text-lg">
          <input
            type="checkbox"
            className=""
            name="tnc"
            checked={userInfo.tnc}
            onChange={handleChange}
          />{error.tnc && (
            <span className="text-[14px] text-red-700">{error.tnc}</span>
          )}
          <span>I Accept All Term & Conditions</span>
        </div>

        <Button onclick={handleSubmit} buttonName={"Submit"}></Button>
      </div>
    </div>
  );
}

export default RegisterPage;
