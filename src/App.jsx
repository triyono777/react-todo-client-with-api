function App() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Contoh Props</h1>

      <Greeting name="Mahasiswa PW2" />
      <Greeting name="Triyono" />
    </main>
  );
}

function Greeting({ name }) {
  return <p>Halo, {name}! Selamat belajar React.</p>;
}

export default App;