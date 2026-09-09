import { Routes, Route } from 'react-router-dom'
import './main.css'
import Landing from './pages/Landing.jsx'
import Portfolio from './pages/Portfolio.jsx'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
    )
}

export default App
