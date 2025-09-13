// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';


import Home from './page/Home';
import Experience from './page/Experience';
import ReactConceptsExamples from './page/ReactConceptsExamples';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home/>}/>
         <Route path="/react" element={<ReactConceptsExamples/>}/>
          <Route path="/experience" element={<Experience />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;