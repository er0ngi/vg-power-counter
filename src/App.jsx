import { useState } from "react";
import { RotateCcw } from 'lucide-react';
import { Counter} from './components'

export default function App() {
  // We use an array of 6 numbers to represent the power counters.
  const [powers, setPowers] = useState(Array(6).fill(0));

  // The power amounts for the global buttons.
  const standardPowerSet = [5000, 10000, 15000];

  // This function adds a specific amount to all counters.
  const increaseAll = (amount) => {
    setPowers((prev) => prev.map((p) => p + amount));
  };

  // This function resets all counters to zero.
  const resetAll = () => {
    setPowers(Array(6).fill(0));
  };

  // This function increases or decreases a single counter based on its index.
  const updateOne = (index, amount) => {
    setPowers((prev) =>
      prev.map((p, i) => (i === index ? p + amount : p))
    );
  };

  return (
    <div className="flex flex-col bg-red-100">
      {/* Control buttons for all counters */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
        {/* Buttons for increasing all counters */}
        {standardPowerSet.map((power, index) => (
          <button
            key={`power-${index}`}
            onClick={() => increaseAll(power)}
            className="relative px-6 py-3 text-lg font-semibold rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg active:scale-95"
          >
            +{power / 1000}K
          </button>
        ))}
        
        {/* Button to reset all counters */}
        <button
          onClick={resetAll}
          className="relative px-6 py-3 text-lg font-semibold rounded-full bg-gradient-to-br from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg active:scale-95 flex items-center gap-2"
        >
          <RotateCcw size={20} />
          <span>Reset</span>
        </button>
      </div>

      {/* Grid of individual power counters */}
      <div className="grid grid-cols-3 gap-6 max-w-5xl w-full">
        {powers.map((power, index) => (
          <Counter
            key={index}
            power={power}
            index={index}
            onIncrease={updateOne}
          />
        ))}
      </div>
    </div>
  );
}

