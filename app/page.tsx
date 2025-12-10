import Minesweeper from './components/Minesweeper';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
      <h1 style={{ marginBottom: '30px', color: '#333' }}>Minesweeper</h1>
      <Minesweeper />
    </main>
  );
}
