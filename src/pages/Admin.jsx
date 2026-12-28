import { Link } from 'react-router';

export default function Admin() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="register-box">
      <h1>Dashboard Admin</h1>

      <p>Panel Pengelolaan Sistem Data Balita Posyandu</p>

      <div className="menu-admin">
        <h3>Menu Admin</h3>

        <p>
          <Link to="/toddler">
            Data Balita
          </Link>
        </p>

        <p>
          <Link to="/orangtua">
            Data Orang Tua
          </Link>
        </p>

        <p>
          <Link to="/kelola-user">
            Kelola Akun User
          </Link>
        </p>
      </div>
    </div>
  );
}
