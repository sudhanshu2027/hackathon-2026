import { useState } from 'react';
import api from '../api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      // Send login details to backend
      const { data } = await api.post('/auth/login', form);

      // Save JWT token to localStorage
      localStorage.setItem('token', data.token);

      // Show success message and redirect to dashboard
      setMsg('Logged in!');
      window.location.href = '/dashboard';
    } catch (e) {
      // Show backend error (like "User not found" or "Invalid password")
      setMsg(e.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="col-md-6 mx-auto mt-5">
      <h3 className="text-center mb-4">Login</h3>

      <form onSubmit={submit}>
        <input
          type="email"
          className="form-control my-2"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="btn btn-success w-100">Login</button>
      </form>

      {/* Message display */}
      {msg && <div className="alert alert-info mt-3 text-center">{msg}</div>}

      {/* Register link */}
      <p className="mt-3 text-center">
        Don't have an account? <a href="/register">Register here</a>
      </p>
    </div>
  );
}
