import React, { useState } from 'react';
import { z } from 'zod';
import Layout from '../components/Layout';

// Validation Schemas using Zod
const signInSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
});

const signUpSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const SignIn = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      signInSchema.parse(formData);
      // Handle successful sign-in here
      console.log('Sign In Successful:', formData);
      setErrors({});
    } catch (err) {
      setErrors(err.formErrors.fieldErrors);
    }
  };

  return (
    <Layout>
    <form className = "in" onSubmit={handleSubmit}>
      <h6 style={{color: "white", fontSize: "xx-large"}}>Sign In</h6>
      <div>
        <label style={{color: "white", fontSize: "x-large"}}>Email</label>
        <input className='email'
          type="email"
          placeholder='Email'
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        {errors.email && <p>{errors.email[0]}</p>}
      </div>
      <div>
        <label style={{color: "white", fontSize: 'x-large'}}>Password</label>
        <input className='pass'
          type="password"
          placeholder='Password'
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        {errors.password && <p>{errors.password[0]}</p>}
      </div>
      <button className='btnsi' type="submit">Sign In</button>
      <label style={{color: 'white'}}>
          <input type="checkbox" defaultChecked="checked" name="remember" /> Remember me
        </label>
        {/* <div className="container" style={{backgroundColor: '#f1f1f1'}}>
          <button type="button" className="cancelbtn">Cancel</button>
          <span className="psw">Forgot <a href="#">password?</a></span>
        </div> */}
    </form>
    </Layout>
  );
};

export default SignIn;