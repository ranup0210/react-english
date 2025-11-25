import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import { InputBox } from './components/index.js'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () =>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
  const convert = () =>{
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div className='w-full h-screen flex flex-wrap
    justify-center items-center bg-cover bg-no-repeat'
    style={{ backgroundImage:`url(https://images.pexels.com/photos/164636/pexels-photo-164636.jpeg?_gl=1*1msag3g*_ga*MTk3NzM3NDkzMS4xNzYzNDMxOTMx*_ga_8JE65Q40S6*czE3NjM4MDM0MTckbzIkZzEkdDE3NjM4MDM0NzgkajU5JGwwJGgw)` }}
    >
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto border border-gray-60 
        rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          <form onSubmit={(e) =>{
            e.preventDefault()
            convert()
          }}>
            <div className='w-full mb-1'>
              <InputBox
              label= "from"
              amount= {amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              onAmountChange={(amount) => setAmount(amount)}
              selectedCurrency={from}
              />
            </div>
            <div className='relative w-full h-0.5'>
              <button
              className='absolute left-1/2 -translate-x-1/2
              -tanslate-y-1/2 boeder-2 border-white
              rounded-md bg-blue-600 text-white px-2 py-0.5'
              onClick={swap}
              >swap</button>
            </div>
            <div className='w-full mb-1'>
              <InputBox
              label= "to"
              currencyOptions={options}
              amount= {convertedAmount}
              onCurrencyChange={(currency) => setTo(currency)}
              selectedCurrency={to}
              amountDisabled
              />
            </div>
            <button
            type ='submit'
            className='w-full bg-blue-600 text-white px-4
            py-3 rounded-lg'
            >Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
