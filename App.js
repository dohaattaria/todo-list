import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Login from './pages/Login';
import Todo from './pages/Todo';

function App() {
  const [user, setUser] = useState(localStorage.getItem('user'));

  useEffect(() => {
    setUser(localStorage.getItem('user'));
  }, []);

  return (
    <div className={`app ${localStorage.getItem('theme') || 'dark'}`}>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/signin" />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/login" element={<Login />} />
          <Route path="/todo" element={user ? <Todo /> : <Navigate to="/login" />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;






