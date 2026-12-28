import { useApi } from '../useApi.js';
import ErrorBox from '../components/ErrorBox.jsx';

export default function KelolaUser() {
  const { data, error, loading } = useApi('/auth/users');

  const users = data?.data || [];

  return (
    <section>
      <div className="judul-halaman">
        <h1>Kelola Akun User</h1>
      </div>

      <div className="kartu">
        <h3>Daftar Akun Pengguna</h3>

        {loading && <p>Memuat data akun...</p>}

        {error && <ErrorBox error={error} />}

        {!loading && !error && (
          <>
            <p>Jumlah akun terdaftar: {data?.jumlah || 0}</p>

            {users.length === 0 ? (
              <p>Belum ada akun pengguna.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Tanggal Dibuat</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>{item.username}</td>
                      <td>{item.role}</td>
                      <td>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString('id-ID')
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </section>
  );
}
