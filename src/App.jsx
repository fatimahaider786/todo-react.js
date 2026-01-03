import { useState, createContext } from 'react'
import Todo from './components/Todo'

export const CountContext = createContext()

function App() {
  const [count, setCount] = useState(0)
  const [todo, setTodo] = useState('')

  return (
    <CountContext.Provider value={{ count, setCount, todo, setTodo }}>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-[350px] bg-white p-6 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-4">
            📝 Context App
          </h1>
          <Todo />
        </div>
      </div>
    </CountContext.Provider>
  )
}

export default App
