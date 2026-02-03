import { Route, Routes } from 'react-router'
import Game from './Game'
import Home from './Home'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/game/:mode' element={<Game />} />
    </Routes>
  )
}

export default App
