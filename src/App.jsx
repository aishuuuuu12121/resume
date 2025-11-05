import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Landingpage from './pages/Landingpage';
import Resumegenerator from './pages/Resumegenerator';
import Forms from './pages/Forms';
import History from './pages/History';
import Pnf from './pages/Pnf';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        <Routes>
          {/* Default (Home) route */}
          <Route path="/" element={<Landingpage />} />

          {/* Other routes */}
          <Route path="/resume-generator" element={<Resumegenerator />} />
          <Route path="/form" element={<Forms />} />
          <Route path="/history" element={<History />} />

          {/* Catch-all route for 404 page */}
          <Route path="*" element={<Pnf />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
