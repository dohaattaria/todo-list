import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const storedEmail = localStorage.getItem('user');
    const storedPassword = localStorage.getItem('password');
    if (email === storedEmail && password === storedPassword) {
      navigate('/todo');
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <form>
      <h2>Login</h2>
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin} type="button">Login</button>
    </form>
  );
}

export default Login;
