import './App.css'
import { useState } from 'react'

function App() {
  {/* useState는 배열을 넘겨준다 D structer */}
  const [count, setCount] = useState(0)
  {/*first class object(funtion) first cityzen? 시티즌 
    console.log는 웹에서 count가 증가*/}

  return (
    <>
      <h1>카운터 {count}</h1>         
      <button onClick = { () => {
        setCount(prev => prev + 1 )
      }}>
        증가
        </button>
    </>
  )
}

export default App