import { useState } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../Api.js';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
    konfirmasiPassword: '',
  });

  const [error, setError] = useState('');
  const [pesan, setPesan] = useState('');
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
    setPesan('');

    if (!form.username.trim()) {
      setError('Username wajib diisi.');
      return;
    }

    if (form.username.trim().length < 3) {
      setError('Username minimal 3 karakter.');
      return;
    }

    if (form.password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    if (form.password !== form.konfirmasiPassword) {
      setError('Konfirmasi password tidak sama.');
      return;
    }

    try {
      setLoading(true);

      await api('/auth/register', {
        method: 'POST',
        body: {
          username: form.username.trim(),
          password: form.password,
        },
      });

      setPesan('Registrasi berhasil. Mengalihkan ke halaman Login...');

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-box">
        <h1>Form Register</h1>

        <p className="register-desc">
          Silakan isi data untuk membuat akun.
        </p>

        <form onSubmit={kirim} noValidate>
          <label className="register-field">
            <span>Username</span>
            <input
              type="text"
              name="username"
              placeholder="Masukkan username"
              value={form.username}
              onChange={ubah}
              autoComplete="username"
            />
          </label>

          <label className="register-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="Masukkan password"
              value={form.password}
              onChange={ubah}
              autoComplete="new-password"
            />
          </label>

          <label className="register-field">
            <span>Konfirmasi Password</span>
            <input
              type="password"
              name="konfirmasiPassword"
              placeholder="Ulangi password"
              value={form.konfirmasiPassword}
              onChange={ubah}
              autoComplete="new-password"
            />
          </label>

          {error && <p className="error">{error}</p>}
          {pesan && <p className="success">{pesan}</p>}

          <button
            className="btn-daftar"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>
      </div>
    </section>
  );
}
