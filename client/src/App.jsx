import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState('Checking backend...');

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setHealth(d.status === 'ok' ? 'Backend connected' : 'Backend unavailable'))
      .catch(() => setHealth('Backend unavailable'));
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1>Generated Application</h1>
      <p>Prompt: "Create a recipe sharing platform with search, ratings, and user collections"</p>
      <p>{health}</p>
    </main>
  );
}
