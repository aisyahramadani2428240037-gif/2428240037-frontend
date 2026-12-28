import { Link, NavLink, Outlet } from 'react-router';

export default function Layout() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const menuAdmin = [
    { to: '/admin', label: 'Dashboard Admin' },
    { to: '/toddler', label: 'Data Balita' },
    { to: '/orangtua', label: 'Data Orang Tua' },
    { to: '/kelola-user', label: 'Kelola Akun User' },
  ];

  const menuUser = [
    { to: '/user', label: 'Dashboard User' },
    { to: '/toddler', label: 'Data Balita' },
    { to: '/orangtua', label: 'Data Orang Tua' },
  ];

  const menu = user?.role === 'admin'
    ? menuAdmin
    : user?.role === 'user'
      ? menuUser
      : [];

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            Sistem Data Balita
          </Link>

          <nav className="menu">
            {menu.map((m) => (
              <NavLink key={m.to} to={m.to}>
                {m.label}
              </NavLink>
            ))}

            {!token && (
              <NavLink to="/register">Register</NavLink>
            )}
          </nav>

          <p className="npm">2428240037</p>
        </div>
      </header>

      <main className="konten">
        <Outlet />
      </main>
    </div>
  );
}
