// App.jsx
import { useState, useCallback } from 'react';
import Greet from './components/Greet';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const name = useCallback(() =>{

  } , []); // memoized callback

  return (
    <>
      <Greet name={name} />
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(c => c + 1)}>Add Count</button>
    </>
  );
}

export default App;
