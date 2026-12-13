import { useState } from 'react';

export function App() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <main>
      <h1>Hello World!</h1>
      <button type="button" onClick={() => setClickCount((previousClickCount) => previousClickCount + 1)}>
        Clicked {clickCount} times
      </button>
    </main>
  );
}
