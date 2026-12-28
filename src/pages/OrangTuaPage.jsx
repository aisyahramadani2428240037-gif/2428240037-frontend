import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApi } from '../useApi.js';
import { api } from '../Api.js';
import ErrorBox from '../components/ErrorBox.jsx';

function ambilArray(d) {
  if (Array.isArray(d)) return d;
  if (d && typeof d === 'object') {
    const kunci = Object.keys(d).find((k) => Array.isArray(d[k]));
    if (kunci) return d[kunci];
  }
  return [];
}

function teks(nilai) {
  if (nilai == null || nilai === '') return '—';
  if (typeof nilai === 'object') {
    return [nilai.jalan, nilai.kota].filter(Boolean).join(', ') || '—';
  }
  return String(nilai);
}

export default function OrangTuaPage() {
  const navigate = useNavigate();
  const ortu = useApi('/orangtua');
  const balita = useApi('/toddler');

  const barisOrtu = ambilArray(ortu.data);
  const barisBalita = ambilArray(balita.data);

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = user?.role === 'admin';

  const [form, setForm] = useState({
    nama: '',
    noTelepon: '',
    alamat: '',
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [pesan, setPesan] = useState('');
  const [loading, setLoading] = useState(false);

  const idOrtu = (b) => b.orangTuaId?._id ?? b.orangTuaId;

  const namaAnak = (id) =>
    barisBalita
      .filter((b) => String(idOrtu(b)) === String(id))
      .map((b) => b.nama)
      .join(', ') || '—';

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ nama: '', noTelepon: '', alamat: '' });
    setEditId(null);
  };

  const simpan = async (e) => {
    e.preventDefault();
    setError('');
    setPesan('');

    if (!form.nama.trim() || !form.noTelepon.trim() || !form.alamat.trim()) {
      setError('Semua data wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      if (editId) {
        await api(`/orangtua/${editId}`, {
          method: 'PATCH',
          body: form,
        });
        setPesan('Data orang tua berhasil diperbarui.');
      } else {
        await api('/orangtua', {
          method: 'POST',
          body: form,
        });
        setPesan('Data orang tua berhasil ditambahkan.');
      }

      resetForm();
      navigate(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const mulaiEdit = (o) => {
    setEditId(o._id);
    setForm({
      nama: o.nama || '',
      noTelepon: o.noTelepon || '',
      alamat: o.alamat || '',
    });
    setError('');
    setPesan('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hapus = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data orang tua ini?')) return;

    setError('');
    setPesan('');

    try {
      await api(`/orangtua/${id}`, { method: 'DELETE' });
      setPesan('Data orang tua berhasil dihapus.');
      navigate(0);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <h1>Data Orang Tua</h1>
      </div>

      <ErrorBox error={ortu.error || balita.error || error} />

      {isAdmin && (
        <div className="kartu">
          <h3>{editId ? 'Edit Orang Tua' : 'Tambah Orang Tua'}</h3>

          <form onSubmit={simpan}>
            <label className="register-field">
              <span>Nama Orang Tua</span>
              <input
                name="nama"
                value={form.nama}
                onChange={ubah}
                placeholder="Masukkan nama orang tua"
              />
            </label>

            <label className="register-field">
              <span>Nomor Telepon</span>
              <input
                name="noTelepon"
                value={form.noTelepon}
                onChange={ubah}
                placeholder="Masukkan nomor telepon"
              />
            </label>

            <label className="register-field">
              <span>Alamat</span>
              <input
                name="alamat"
                value={form.alamat}
                onChange={ubah}
                placeholder="Masukkan alamat"
              />
            </label>

            <button className="btn-daftar" type="submit" disabled={loading}>
              {loading
                ? 'Menyimpan...'
                : editId
                  ? 'Simpan Perubahan'
                  : '+ Tambah Orang Tua'}
            </button>

            {editId && (
              <button
                type="button"
                className="aksi-tombol"
                onClick={resetForm}
              >
                Batal
              </button>
            )}
          </form>

          {pesan && <p className="success">{pesan}</p>}
        </div>
      )}

      <div className="kartu tabel-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Alamat</th>
              <th>No. Telepon</th>
              <th>Balita</th>
              {isAdmin && <th>Aksi</th>}
            </tr>
          </thead>

          <tbody>
            {barisOrtu.map((o) => (
              <tr key={o._id}>
                <td><b>{teks(o.nama)}</b></td>
                <td>{teks(o.alamat)}</td>
                <td>{teks(o.noTelepon)}</td>
                <td>{namaAnak(o._id)}</td>

                {isAdmin && (
                  <td>
                    <button
                      className="aksi-tombol btn-edit"
                      onClick={() => mulaiEdit(o)}
                    >
                      Edit
                    </button>
                    <button
                      className="aksi-tombol btn-hapus"
                      onClick={() => hapus(o._id)}
                    >
                      Hapus
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {ortu.loading || balita.loading ? (
          <p className="kosong">Memuat...</p>
        ) : barisOrtu.length === 0 ? (
          <p className="kosong">Belum ada data orang tua.</p>
        ) : null}
      </div>
    </section>
  );
}
