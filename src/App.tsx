import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
  }

  return (
    <main>
      <h1>Counter App</h1>
      <p>You clicked {count} times.</p>
      <button onClick={handleClick}>Click me</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>
        Decrement
      </button>
    </main>
  )
}

export default App
