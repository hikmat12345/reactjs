import logo from './logo.svg';
import './App.css';
import Card, { Card2 } from './components/card';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Suspense, lazy } from 'react';

function App() {
  const About = lazy(() => import('./pages/about'))

  return (
    <div className="App">
      {/* <Card name="hellow" description="lorum ipsum dummy text" />
      <Card name="world" description="lorum is just a simply dummy text" />
      <Card2 /> */}
      <header>

      </header>
      <BrowserRouter>
        <Suspense fallback={<div> Loading</div>}>
          <Routes>
            <Route path='/about' element={<About />} />
            <Route path='/contactus' element={<About />} />
            <Route path='/home' element={<About />} />
            <Route path='/videos' element={<About />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
}

export default App;
