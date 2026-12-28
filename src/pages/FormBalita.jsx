import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../Api.js';
import { useApi } from '../useApi.js';

export default function FormBalita() {
  const navigate = useNavigate();
  const { data } = useApi('/orangtua');

  const [form, setForm] = useState({
    nama: '',
    tanggalLahir: '',
    jenisKelamin: '',
    beratKg: '',
    tinggiCm: '',
    alamat: {
      jalan: '',
      kota: '',
    },
    orangTuaId: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const orangTua = Array.isArray(data)
    ? data
    : data?.data || [];

  const ubah = (e) => {
    const { name, value } = e.target;

    if (name === 'jalan' || name === 'kota') {
      setForm((prev) => ({
        ...prev,
        alamat: {
          ...prev.alamat,
          [name]: value,
        },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const kirim = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !form.nama.trim() ||
      !form.tanggalLahir ||
      !form.jenisKelamin ||
      !form.beratKg ||
      !form.tinggiCm ||
      !form.orangTuaId
    ) {
      setError('Semua data wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      await api('/toddler', {
        method: 'POST',
        body: {
          ...form,
          beratKg: Number(form.beratKg),
          tinggiCm: Number(form.tinggiCm),
        },
      });

      alert('Data balita berhasil ditambahkan.');
      navigate('/toddler');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-box">
        <h1>Tambah Data Balita</h1>

        <form onSubmit={kirim}>
          <label className="register-field">
            <span>Nama Balita</span>
            <input
              name="nama"
              value={form.nama}
              onChange={ubah}
              placeholder="Masukkan nama balita"
            />
          </label>

          <label className="register-field">
            <span>Tanggal Lahir</span>
            <input
              type="date"
              name="tanggalLahir"
              value={form.tanggalLahir}
              onChange={ubah}
            />
          </label>

          <label className="register-field">
            <span>Jenis Kelamin</span>
            <select
              name="jenisKelamin"
              value={form.jenisKelamin}
              onChange={ubah}
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </label>

          <label className="register-field">
            <span>Berat Badan (kg)</span>
            <input
              type="number"
              name="beratKg"
              value={form.beratKg}
              onChange={ubah}
              step="0.1"
              min="0"
            />
          </label>

          <label className="register-field">
            <span>Tinggi Badan (cm)</span>
            <input
              type="number"
              name="tinggiCm"
              value={form.tinggiCm}
              onChange={ubah}
              step="0.1"
              min="0"
            />
          </label>

          <label className="register-field">
            <span>Jalan</span>
            <input
              name="jalan"
              value={form.alamat.jalan}
              onChange={ubah}
              placeholder="Masukkan jalan"
            />
          </label>

          <label className="register-field">
            <span>Kota</span>
            <input
              name="kota"
              value={form.alamat.kota}
              onChange={ubah}
              placeholder="Masukkan kota"
            />
          </label>

          <label className="register-field">
            <span>Orang Tua</span>
            <select
              name="orangTuaId"
              value={form.orangTuaId}
              onChange={ubah}
            >
              <option value="">Pilih orang tua</option>
              {orangTua.map((o) => (
                <option key={o._id} value={o._id}>
                  {o.nama}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="error">{error}</p>}

          <button
            className="btn-daftar"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Menyimpan...' : 'Simpan Data Balita'}
          </button>

          <button
            className="tombol"
            type="button"
            onClick={() => navigate('/toddler')}
            style={{ width: '100%', marginTop: '10px' }}
          >
            Batal
          </button>
        </form>
      </div>
    </section>
  );
}
