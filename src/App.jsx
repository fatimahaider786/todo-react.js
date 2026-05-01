import { useState, createContext } from 'react'
import Todo from './components/Todo'
import Counter from './components/Counter' 

export const CountContext = createContext()

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(0)
  const [count, setCount] = useState(0) 

  return (
    <CountContext.Provider value={{ num1, setNum1, num2, setNum2, result, setResult, count, setCount }}>
      <div className="min-h-screen flex items-center justify-center bg-slate-300 p-6">
        {/* Container for both cards */}
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl justify-center">
          
          {/* Card 1: Calculator */}
          <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl border-t-4 border-indigo-500">
            <h1 className="text-2xl font-black text-center mb-6 text-slate-800">
              🥰 Smart Calc
            </h1>
            <Todo />
          </div>

          {/* Card 2: Increment/Decrement */}
          <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl border-t-4 border-pink-500 flex flex-col justify-center">
            <h1 className="text-2xl font-black text-center mb-6 text-slate-800">
              🎉 Counter App
            </h1>
            <Counter />
          </div>

        </div>
      </div>
    </CountContext.Provider>
  )
}

export default App