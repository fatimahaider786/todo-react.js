import { useContext } from 'react'
import { CountContext } from '../App'

function Counter() {
  const { count, setCount } = useContext(CountContext)

  return (
    <div className="flex flex-col items-center">
      {/* Number Display - Adjusted Margin */}
      <div className="mb-6">
        <h2 className="text-8xl font-black text-gray-800 ">
          {count}
        </h2>
      </div>

      {/* Buttons Container */}
      <div className="w-full space-y-8">
        
        {/* Plus & Minus - Balanced Gap */}
        <div className="flex justify-center items-center gap-8">
          <button 
            onClick={() => setCount(count - 1)}
            className="w-20 h-20  bg-red-500 text-green-950 text-4xl font-bold hover:bg-red-200  flex items-center justify-center "
          >
            −
          </button>
          
          <button 
            onClick={() => setCount(count + 1)}
            className="w-20 h-20  bg-green-400 text-red-400 text-4xl font-bold hover:bg-emerald-600  flex items-center justify-center"
          >
            +
          </button>
        </div>

        {/* Reset Button - Always Visible with Background */}
        <button 
          onClick={() => setCount(0)}
          className="w-full  py-4 bg-pink-400 text-gray-600 rounded-2xl font-bold  hover:bg-pink-900 hover:text-gray-800  border border-gray-900"
        >
          Reset Counter
        </button>
      </div>
    </div>
  )
}

export default Counter