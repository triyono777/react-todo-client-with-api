function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>React + PW2</h1>
      <p>Ini adalah halaman React pertama kalian.</p>
      <Hello />
    </main>
  );
}
function Hello() {
  return <p>Halo, ini dari komponen Hello.</p>;
}

export default App;