import { Route, Routes } from 'react-router'
import './App.css'
import  HeaderCom  from './components/Header'
import MenuBar from './components/menuBar'
import Bar from "./pages/bar/bar"

function App() {

  return (
    <body>
      <HeaderCom />
      <MenuBar />
      <Routes>
        
        <Route path='/' element={<Bar />}/>
        {/* <Route path='/non-choy' element={<Nonchoy />}/> */}
      </Routes>
    </body>
  )
}

export default App
