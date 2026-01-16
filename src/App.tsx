import { useState } from 'react'
import viteLogo from '/vite.svg'
import { Header } from './shared/Header/Header'
import './App.css'
import { Main } from './Home/Main'
import { Button } from './components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='grid grid-cols-12 bg-gradient-secondary'>
        <Header />
        {/* <Main className='col-span-12 bg-gradient-dark'>
          <div className='grid grid-cols-12'>
            <div className='col-span-6 col-start-4'>
              <h2 className='text-9xl font-bold mb-6'>Добро пожаловать</h2>
              <p className='text-text-secondary'>Обзор ваших задач</p>
              <Button className='btn-gradient mt-6'>Создать задачу</Button>
            </div>
          </div>
        </Main> */}
      </div>

      <div className="p-20 bg-green-200 text-green-800 grid grid-cols-3 gap-2">
        <div className="bg-green-100 rounded p-5">card 1</div>
        <div className="bg-green-100 rounded p-5">card 2</div>
        <div className="bg-green-100 rounded p-5">card 3</div>
        <div className="bg-green-100 rounded p-5">card 4</div>
        <div className="bg-green-100 rounded p-5">card 5</div>
        <div className="bg-green-100 rounded p-5">card 6</div>
      </div>
      <div className="p-20 bg-blue-200 text-blue-800 grid grid-cols-3 grid-rows-3 gap-3">
        <div className="bg-blue-100 rounded p-5">card 1</div>
        <div className="row-span-2 bg-blue-100 rounded p-5">card 2</div>
        <div className="bg-blue-100 rounded p-5">card 3</div>
        <div className="row-span-2 bg-blue-100 rounded p-5">card 4</div>
        <div className="row-span-2 bg-blue-100 rounded p-5">card 5</div>
        <div className="bg-blue-100 rounded p-5">card 6</div>
      </div>
      <div className="p-20 bg-pink-200 text-pink-800 grid grid-cols-4 grid-rows-3 gap-3">
        <div className="row-span-3 bg-pink-100 rounded p-5">image</div>
        <div className="col-span-2 row-span-2 bg-pink-100 rounded p-5 flex items-center justify-center">content</div>
        <div className="bg-pink-100 rounded p-5">action</div>
        <div className="row-start-3 col-start-2 col-span-3 bg-pink-100 rounded p-5">footer</div>
      </div>



    </>
  )
}

export default App

