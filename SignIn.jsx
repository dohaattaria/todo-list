import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignIn = () => {
    if (email && password) {
      localStorage.setItem('user', email);
      localStorage.setItem('password', password);
      alert('Account created! Please login.');
      navigate('/login');
    }
  };

  return (
    <form>
      <h2>Sign In</h2>
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignIn} type="button">Sign In</button>
    </form>
  );
}

export default SignIn;
