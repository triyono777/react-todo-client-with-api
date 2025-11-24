import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0); // state awal 0

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Counter Sederhana</h1>
      <p>Nilai sekarang: {count}</p>
      <button onClick={increment}>Tambah 1</button>
    </main>
  );
}

export default App;