
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Generation from './pages/Generation'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/generate"} element={<Generation />} />
      </Routes>
    </div>
  )
}

export default App