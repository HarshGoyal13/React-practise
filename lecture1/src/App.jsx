import React, { useEffect, useState } from "react";

function App() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value < 0) {
      setValue(0);
    }
  }, [value]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white">
      <h1 className="text-4xl font-bold mb-6">Counter App</h1>

      <h2 className="text-2xl mb-8">
        Counter Value : <span className="font-semibold">{value}</span>
      </h2>

      <div className="flex gap-4">
        <button
          onClick={() => setValue(value + 1)}
          className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition"
        >
          Add Value
        </button>

        <button
          onClick={() => setValue(value - 1)}
          className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
        >
          Decrease Value
        </button>

        <button
          onClick={() => setValue(0)}
          className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
        >
          Reset Value
        </button>
      </div>
    </div>
  );
}

export default App;
