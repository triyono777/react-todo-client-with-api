import { useState } from 'react';

function App() {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // mencegah reload halaman
    alert(`Halo, ${name || 'Anonim'}!`);
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Form Sederhana</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Nama:
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: '0.5rem' }}
          />
        </label>

        <button type="submit" style={{ marginLeft: '1rem' }}>
          Kirim
        </button>
      </form>

      <p>Isi sekarang: {name || '(belum diisi)'}</p>
    </main>
  );
}

export default App;