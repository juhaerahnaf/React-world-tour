import { Suspense } from 'react'
import Coutries from './Components/Countries/Countries'
import './App.css'
import Countries from './Components/Countries/Countries'

const countriesPromise = fetch ('https://openapi.programming-hero.com/api/all')
  .then(responce => responce.json());
function App() {

  return (
    <>
      <Suspense fallback = {<p className='text-center'>Juhaer on the go..........✨</p>}>
        <Countries countriesPromise = {countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
