import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { api } from '../Api.js';

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const ubah = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const kirim = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password) {
      setError('Username dan password wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      const data = await api('/auth/login', {
        method: 'POST',
        body: form,
      });

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-box">
        <h1>Login</h1>

        <p className="register-desc">
          Silakan login untuk masuk ke Sistem Informasi Data Balita.
        </p>

        <form onSubmit={kirim}>
          <label className="register-field">
            <span>Username</span>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={ubah}
              placeholder="Masukkan username"
              autoComplete="username"
            />
          </label>

          <label className="register-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={ubah}
              placeholder="Masukkan password"
              autoComplete="current-password"
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button
            className="btn-daftar"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>
      </div>
    </section>
  );
}
