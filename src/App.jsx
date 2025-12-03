import './App.css';
import { useState } from "react";
import Navigation from './components/Navigation/Navigation';
import Contact from './components/contact/Contact';
import Contactform from './components/contactform/Contactform';


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navigation />
      <main className='main_container'>
          <Contact />
      <Contactform />

      </main>
      
    </>
  );
}

export default App;
