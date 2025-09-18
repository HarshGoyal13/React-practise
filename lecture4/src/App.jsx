import React, { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [number, setNumber] = useState(true);
  const [char, setChar] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (char) str += "!@#$%^&*()_+{}[]|?/";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, number, char]);

  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, char, passwordGenerator]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">
        🔐 Password Generator
      </h1>

      <div className="w-full max-w-md mx-auto bg-gray-800 rounded-2xl shadow-lg p-6">
        {/* Input & Copy */}
        <div className="flex mb-6">
          <input
            type="text"
            value={password}
            className=" border-1 border-white-400 flex-grow text-lg px-3 py-2 rounded-l-lg  text-white "
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipBoard}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition rounded-r-lg font-semibold"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Length */}
          <div>
            <label className="block mb-1 font-medium">
              Length: <span className="text-blue-400">{length}</span>
            </label>
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              className="w-full cursor-pointer accent-blue-500"
              onChange={(e) => setLength(Number(e.target.value))}
            />
          </div>

          {/* Options */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={number}
                onChange={() => setNumber((prev) => !prev)}
                className="w-4 h-4 accent-blue-500"
              />
              <span>Include Numbers</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={char}
                onChange={() => setChar((prev) => !prev)}
                className="w-4 h-4 accent-blue-500"
              />
              <span>Include Symbols</span>
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="w-full bg-green-600 hover:bg-green-700 transition py-2 rounded-lg font-semibold mt-2"
          >
            Generate New Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
