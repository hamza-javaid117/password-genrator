import { useCallback, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (number) str += "0123456789"
    if (char) str += "@#!&"

    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(randomIndex)
    }

    setPassword(pass)

  }, [length, number, char])

  useEffect(() => {
    passwordGenerator()
  }, [length, number, char, passwordGenerator])

  return (
    <>
      <h1 className='text-4xl text-white flex justify-center mt-5 font-bold'>
        Password Generator
      </h1>

      <div className="passgen w-full max-w-md mx-auto shadow-md rounded-lg p-4 my-8 text-orange-500 bg-gray-50">

        <div className='flex justify-center'>
          <input
            type="text"
            value={password}
            onChange={() => {}}
            className='h-9 w-[300px] gap-x-1'
            readOnly
          />

          <button className='h-[50px] w-[100px] bg-blue-700 rounded-2xl ml-3'>
            Copy
          </button>
        </div>

        <div className="2">
          <input
            type="range"
            min={6}
            max={50}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {
              setLength(Number(e.target.value))
            }}
          />

          <label>Length : {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={number}
            id='NumberInput'
            onChange={() => {
              setNumber((prev) => !prev)
            }}
          />

          <label htmlFor='NumberInput'>Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={char}
            id='CharacterInput'
            onChange={() => {
              setChar((prev) => !prev)
            }}
          />

          <label htmlFor='CharacterInput'>Character</label>
        </div>

      </div>
    </>
  )
}

export default App