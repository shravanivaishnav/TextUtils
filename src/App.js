import logo from './logo.svg';
import './App.css';
import Navbar from './components/navbar'; 
import Textform from './components/Textform';
import Alert from './components/Alert';
import { Routes, Route } from "react-router";         
import About from './components/About';


import { useState } from 'react';




function App() {
  const [mode, setMode] = useState('dark'); // Whether dark mode is enabled or not
  const [alert, setalert] = useState(null); 
  const [textColor, setTextColor] = useState('white'); // Text color state 
  const changebgRed=()=>{
    document.body.style.backgroundColor='red';
    setTextColor('white'); // Assuming white text on red
  }
  const changebgyellow=()=>{
    document.body.style.backgroundColor='yellow';
    setTextColor('black'); // Black text on yellow
  }
  const changebggreen=()=>{
    document.body.style.backgroundColor='green';
    setTextColor('white'); // Assuming white text on green
  } 

  const showalert=(message,type)=>{
    setalert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setalert(null);
    }, 4000);
  }
  

  const   Shravani = () => {
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor='black';
      setTextColor('white');
      showalert(":Dark mode has been enabled!","success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      setTextColor('black');
      showalert(":Light mode has been enabled!","success");
    }
  }

  

  return ( 
  <>
   
<Navbar mode={mode} toggleMode={Shravani} changebgRed={changebgRed} changebgyellow={changebgyellow} changebggreen={changebggreen} textColor={textColor}/>
<Alert alert={alert}/>

<div className="container">
  <Routes>
    <Route exact path="/" element={
      <Textform heading="Enter your text here" mode={mode} yoboy={showalert} textColor={textColor} /> 

  }/>

  <Route exact path="/about" element={
      <About mode={mode}/>



   } />

  </Routes>
  

   


</div>






 
</>
  );
}

export default App;
