import { useContext } from 'react'
import { CountContext } from '../App'

function Todo() {
  const { num1, setNum1, num2, setNum2, result, setResult } = useContext(CountContext)

  const handleCalc = (op) => {
    const a = parseFloat(num1) || 0
    const b = parseFloat(num2) || 0

    switch (op) {
      case '+': setResult(a + b); break;
      case '-': setResult(a - b); break;
      case '*': setResult(a * b); break;
      case '/': setResult(b !== 0 ? (a / b).toFixed(2) : 'Error'); break;
      case '**': setResult(a ** b); break;
      case '%': setResult(a % b); break;
      default: setResult(0);
    }
  }

  return (
    <div className="space-y-5">
      {/* Inputs Section */}
      <div className="space-y-3">
        <input
          type="number"
          placeholder="First Number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="w-full px-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
        />
        <input
          type="number"
          placeholder="Second Number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="w-full px-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
        />
      </div>

      {/* Result Screen */}
      <div className="py-4 px-2 bg-indigo-600 rounded-2xl text-center ">
        <span className="text-xs text-indigo-200 block  font-bold">Total Result</span>
        <span className="text-3xl font-bold text-white ">
          {result}
        </span>
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => handleCalc('+')} className="calc-btn bg-orange-300 text-orange-800">+</button>
        <button onClick={() => handleCalc('-')} className="calc-btn bg-blue-300 text-blue-900">-</button>
        <button onClick={() => handleCalc('*')} className="calc-btn bg-green-300 text-green-800">×</button>
        <button onClick={() => handleCalc('/')} className="calc-btn bg-purple-300 text-purple-900">÷</button>
        <button onClick={() => handleCalc('**')} className="calc-btn bg-pink-400 text-pink-200">^</button>
        <button onClick={() => handleCalc('%')} className="calc-btn bg-yellow-500 text-yellow-800">%</button>
      </div>

      <button 
        onClick={() => {setNum1(''); setNum2(''); setResult(0)}}
        className="w-full py-3 mt-2 text-sm font-bold text-gray-900 hover:text-red-500 "
      >
        Clear All
      </button>

      <style jsx>{`
        .calc-btn {
          @apply h-14 rounded-2xl text-xl font-bold transition-all active:scale-90 hover:shadow-md;
        }
      `}</style>
    </div>
  )
}

export default Todo