
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment,decrement,reset } from './useslice';
function App() {
  const count=useSelector((state)=>state.counter.num)
  const dispatch=useDispatch();
  
  
  return (
    <>
    <h1 style={{color:"red",fontSize:"50px"}}>{count}</h1>
    
    <div>
      <button onClick={()=>{dispatch(increment())}}>+</button>
      <button onClick={()=>{dispatch(decrement())}}>-</button>
      <button onClick={()=>{dispatch(reset())}}>reset</button>
    </div>

      
    </>
  )
}

export default App
