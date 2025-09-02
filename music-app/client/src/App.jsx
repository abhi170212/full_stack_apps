import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Create from './pages/Create';
import Footer from './components/footer';
import WeddingGrid from './components/WeddingGrid';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create" element={<Create />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    // <WeddingGrid/>
  );
}

export default App;
