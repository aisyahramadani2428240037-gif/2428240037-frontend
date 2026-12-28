import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useApi } from '../useApi.js';
import { api } from '../Api.js';
import ErrorBox from '../components/ErrorBox.jsx';

export default function Toddler() {
  const { data, error, loading } = useApi('/toddler');

  const [baris, setBaris] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    nama: '',
  });
  const [pesan, setPesan] = useState('');
  const [errorAksi, setErrorAksi] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    setBaris(data?.data ?? []);
  }, [data]);

  const mulaiEdit = (t) => {
    if (!isAdmin) return;

    setEditId(t._id);
    setForm({ nama: t.nama || '' });
    setPesan('');
    setErrorAksi('');
  };

  const ubah = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const simpanEdit = async (e) => {
    e.preventDefault();
    setPesan('');
    setErrorAksi('');

    if (!isAdmin) return;

    if (!form.nama.trim()) {
      setErrorAksi('Nama balita wajib diisi.');
      return;
    }

    try {
      await api(`/toddler/${editId}`, {
        method: 'PATCH',
        body: { nama: form.nama.trim() },
      });

      setBaris((prev) =>
        prev.map((t) =>
          t._id === editId
            ? { ...t, nama: form.nama.trim() }
            : t
        )
      );

      setEditId(null);
      setPesan('Nama balita berhasil diperbarui.');
    } catch (err) {
      setErrorAksi(err.message);
    }
  };

  const hapus = async (id, nama) => {
    if (!isAdmin) return;

    const yakin = window.confirm(
      `Apakah kamu yakin ingin menghapus data balita ${nama}?`
    );

    if (!yakin) return;

    setPesan('');
    setErrorAksi('');

    try {
      await api(`/toddler/${id}`, {
        method: 'DELETE',
      });

      setBaris((prev) => prev.filter((t) => t._id !== id));
      setPesan('Data balita berhasil dihapus.');
    } catch (err) {
      setErrorAksi(err.message);
    }
  };

  return (
    <section>
      <div className="judul-halaman">
        <h1>Data Balita</h1>

        {isAdmin && (
  <Link
    to="/toddler/tambah"
    className="aksi-tombol btn-edit"
    style={{
      display: 'inline-block',
      width: 'auto',
      padding: '6px 12px',
      fontSize: '12px',
      textDecoration: 'none'
    }}
  >
    + Tambah Balita
  </Link>
)}
      
      </div>

      <ErrorBox error={error} />

      {pesan && <p className="success">{pesan}</p>}
      {errorAksi && <p className="error">{errorAksi}</p>}

      {editId && isAdmin && (
        <div className="register-page">
          <div className="register-box">
            <h1>Edit Balita</h1>

            <form onSubmit={simpanEdit}>
              <label className="register-field">
                <span>Nama Balita</span>
                <input
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={ubah}
                  placeholder="Masukkan nama balita"
                />
              </label>

              <button className="btn-daftar" type="submit">
                Simpan Perubahan
              </button>

              <button
                className="tombol"
                type="button"
                onClick={() => setEditId(null)}
                style={{ width: '100%', marginTop: '10px' }}
              >
                Batal
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="kartu tabel-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>JK</th>
              <th>Tanggal Lahir</th>
              <th>Berat (kg)</th>
              <th>Tinggi (cm)</th>
              <th>Orang Tua</th>
              <th>Alamat</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {baris.map((t) => (
              <tr key={t._id}>
                <td>{t.nama}</td>
                <td><span className="badge">{t.jenisKelamin}</span></td>
                <td>
                  {t.tanggalLahir
                    ? new Date(t.tanggalLahir).toLocaleDateString('id-ID')
                    : '—'}
                </td>
                <td className="mono">{t.beratKg}</td>
                <td className="mono">{t.tinggiCm}</td>
                <td>{t.orangTuaId?.nama ?? '—'}</td>
                <td>
                  {[t.alamat?.jalan, t.alamat?.kota]
                    .filter(Boolean)
                    .join(', ') || '—'}
                </td>
                <td>
                  {isAdmin ? (
                    <>
                      <button
                        className="aksi-tombol btn-edit"
                        type="button"
                        onClick={() => mulaiEdit(t)}
                      >
                        Edit
                      </button>

                      <button
                        className="aksi-tombol btn-hapus"
                        type="button"
                        onClick={() => hapus(t._id, t.nama)}
                      >
                        Hapus
                      </button>
                    </>
                  ) : (
                    <span>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {loading && <p className="kosong">Memuat…</p>}

        {!loading && !error && baris.length === 0 && (
          <p className="kosong">Tidak ada data balita.</p>
        )}
      </div>
    </section>
  );
}
