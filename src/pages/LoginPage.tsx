import { type SubmitEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { api } from '../api/axios';
import "./RegisterPage.css";

type ApiError = {
  message: string;
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    try {
      await api.post("/users/login", form);
      navigate('/profile');
    } catch (error: unknown) {
      if (axios.isAxiosError<ApiError>(error)) {
        setError(error.response?.data?.message ?? 'Login failed');
        // Check health of backend connection
      } else {
        setError('Unexpected error');
        await api.get("/health").then((res) => console.log(res));
      }
    }
  }

  return (
  <form onSubmit={handleSubmit} className="register-form">
    <h1>Login</h1>

    <input
      placeholder="Email"
      value={form.email}
      onChange={(e) =>
        setForm((p) => ({ ...p, email: e.target.value }))
      }
    />

    <input
      type="password"
      placeholder="Password"
      value={form.password}
      onChange={(e) =>
        setForm((p) => ({ ...p, password: e.target.value }))
      }
    />

    <button type="submit">Login</button>

    {error && <p className="error">{error}</p>}
  </form>
);
}
