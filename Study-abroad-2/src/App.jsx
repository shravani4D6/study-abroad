import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AllDestinations from './pages/AllDestinations';
import EMICalculator from './pages/EMICalculator';

function App() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface antialiased">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-destinations" element={<AllDestinations />} />
        <Route path="/emi-calculator" element={<EMICalculator />} />
      </Routes>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}

export default App;
