import React from "react";
import NavBar from "./NavBar";
import logo from "../logo.png";
import { useNavigate } from "react-router-dom";
import Backgroundimg from "./Backgroundimg";


const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return (
    <div className="App">
      <Backgroundimg/>
      <div className="App-header" align="bottom">
        <div onClick={handleClick} className="head">
          <img src={logo} className="App-logo" alt="logo" />
          <div className="header">Quick Bulletin</div>
        </div>
        <NavBar />
      </div>
      {children}
      {/* <SignIn/> */}
      {/* <SignUp/> */}
    </div>
  );
};
export default Layout;
