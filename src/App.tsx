import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState<string[]>([])
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = () => {
    setTodos([...todos, newTodo])
    setNewTodo('')
  }

  return (
    <>
      <h1>Todo List</h1>
      <div>
        <input type="text" placeholder="Todo..." value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
        <button onClick={handleAddTodo} color='green'>Create Todo</button>
      </div>
      <>
        <h2>Todo List</h2>
        <ul>
          {todos.map((todo) => (
            <li key={todo} className='todo-item'>{todo}</li>
          ))}
        </ul>
      </>
    </>
  )
}

export default App
