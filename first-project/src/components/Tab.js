import React, {} from "react";
 
const Tab = ({logo, label, onClick, isActive }) => (
    <div
    
        className={`tab ${isActive ? "active" : ""}`}
        onClick={onClick}
    >
        
        <img src={logo} height={30} width={30}/>{label}
    </div>
);
 
export default Tab;