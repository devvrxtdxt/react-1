import React, { useState } from 'react';
import { z } from 'zod';
import Layout from '../components/Layout';


const signUpSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});  

const SignUp = () => {
    const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' });
    const [errors, setErrors] = useState({});
  
    const handleSubmit = (event) => {
      event.preventDefault();
      try {
        signUpSchema.parse(formData);
        // Handle successful sign-up here
        console.log('Sign Up Successful:', formData);
        setErrors({});
      } catch (err) {
        setErrors(err.formErrors.fieldErrors);
      }
    };
  
    return (
      <Layout>
      <form className = "in" onSubmit={handleSubmit}>
        <h6 style={{color: "white", fontSize: "xx-large"}}>Sign Up</h6>
        <div>
          <label style={{color: "white", fontSize: "x-large"}}>Email</label>
          <input className='email'
            placeholder='Email'
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {errors.email && <p>{errors.email[0]}</p>}
        </div>
        <div>
          <label style={{color: "white", fontSize: 'x-large'}}>Password</label>
          <input className='pass'
            placeholder='Password'
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          {errors.password && <p>{errors.password[0]}</p>}
        </div>
        <div>
          <label style={{color: "white", fontSize: 'x-large'}}>Confirm Password</label>
          <input className='pass'
            placeholder='Confirm Password'
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          />
          {errors.confirmPassword && <p>{errors.confirmPassword[0]}</p>}
        </div>
        <button className='btnsi' type="submit">Sign Up</button>
        <label style={{color: 'white'}}>
          <input type="checkbox" defaultChecked="checked" name="remember" /> Remember me
        </label>
      </form>
      </Layout>
    );
  };

  export default SignUp;