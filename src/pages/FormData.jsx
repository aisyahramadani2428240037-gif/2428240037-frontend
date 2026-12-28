import { useState } from 'react';
import { api } from '../Api.js';

export default function FormData() {
  const [form, setForm] = useState({
    nama: '',
    noTelepon: '',
    alamat: '',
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

    if (
      !form.nama.trim() ||
      !form.noTelepon.trim() ||
      !form.alamat.trim()
    ) {
      setError('Semua data wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      await api('/orangtua', {
        method: 'POST',
        body: form,
      });

      setPesan('Data orang tua berhasil disimpan.');

      setForm({
        nama: '',
        noTelepon: '',
        alamat: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-box">
        <h1>Form Data Orang Tua</h1>

        <p className="register-desc">
          Silakan lengkapi data orang tua.
        </p>

        <form onSubmit={kirim}>
          <label className="register-field">
            <span>Nama Orang Tua</span>
            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={ubah}
              placeholder="Masukkan nama orang tua"
            />
          </label>

          <label className="register-field">
            <span>Nomor Telepon</span>
            <input
              type="text"
              name="noTelepon"
              value={form.noTelepon}
              onChange={ubah}
              placeholder="Masukkan nomor telepon"
            />
          </label>

          <label className="register-field">
            <span>Alamat</span>
            <input
              type="text"
              name="alamat"
              value={form.alamat}
              onChange={ubah}
              placeholder="Masukkan alamat"
            />
          </label>

          {error && <p className="error">{error}</p>}
          {pesan && <p className="success">{pesan}</p>}

          <button
            className="btn-daftar"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Menyimpan...' : 'Simpan'}
          </button>
        </form>
      </div>
    </section>
  );
}
