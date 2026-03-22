import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AngryMood from "./pages/moods/AngryMood";
import SadMood from "./pages/moods/SadMood";
import MindGameMenu from "./pages/MindGameMenu";  
import MindGame from "./pages/moods/MindGame";
import FocusTap  from "./pages/moods/FocusTap";
import ColorReflex from "./pages/moods/ColorReflex";
import RelaxOptions from "./pages/RelaxOptions";
import RelaxMood from "./pages/moods/RelaxMood";
import PeaceGame from "./pages/moods/PeaceGame";








function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className=" container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mood/angry" element={<AngryMood />} />
          <Route path="/mood/sad" element={<SadMood />} />
          <Route path="/moood/mind-game" element={<MindGame />} />
          <Route path="/moood/focus-tap" element={<FocusTap />} />
          <Route path="/mind-game" element={<MindGameMenu />} />
          <Route path="/mind-game/color" element={<ColorReflex />} />
          <Route path="/relax" element={<RelaxOptions />} />
          <Route path="/mood/relax" element={<RelaxMood/>} />
          <Route path="/mood/peace" element={<PeaceGame/>} />


        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
