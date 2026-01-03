import { useContext } from 'react'
import { CountContext } from '../App'

function Todo() {
  const { count, setCount, todo, setTodo } = useContext(CountContext)

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Enter todo"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <p className="text-gray-600 text-sm">
        Current Todo: <span className="font-semibold">{todo}</span>
      </p>

      <div className="flex items-center justify-between">
        <span className="font-medium">Count: {count}</span>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 transition"
        >
          Increment
        </button>
      </div>
    </div>
  )
}

export default Todo
