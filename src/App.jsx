import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Name from './assets/components/Name'

function App() {
  const [count,setCount] = useState(0);
  const [text, setText] = useState('');
  
  return (
      <div>
        <Name name={'Roshan'}/>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>Click Here</button><br></br>
        <button onClick={()=>setCount(count+-1)}>Click for decrement</button><br></br>
        <button onClick={()=>setCount(0)}>Reset</button><br></br>
        <label htmlFor='name'>Name</label>
        <input type="text" id="text" value={text} onChange={(e) => setText(e.target.value)}>
        </input>

      <h2>Result:  {text}</h2>
      </div>

  )
}

export default App