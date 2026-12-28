    export default function User() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="register-box">
      <h1>Dashboard User</h1>
      <p>Selamat datang, {user.username}!</p>

      <a href="/toddler">Lihat Data Balita</a>
      <br />
      <a href="/orangtua">Lihat Data Orang Tua</a>
    </div>
  );
}
