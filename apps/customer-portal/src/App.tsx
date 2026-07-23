
import './App.css'
import {Button} from '@repo/ui'
import { formatCurrency } from '@repo/utils'

function App() {
  

  return (
    <>
      <h1>Hello!!</h1>
      <Button onClick={() => alert(formatCurrency(1000.00))} />
    </>
  )
}

export default App
