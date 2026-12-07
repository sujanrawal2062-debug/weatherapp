import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </Router>
  );
}




