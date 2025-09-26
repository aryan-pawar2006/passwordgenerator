import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeChars, setIncludeChars] = useState(false);

  //make a function for password generator:
const passwordgenerator=()=>{
 let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
 if(includeNumbers) str+="0123456789";
 if(includeChars) str+="@#$%^&*";
let newpassword=" ";
for(let i=0;i<length;i++)
{
const randomchar=Math.floor(Math.random()*str.length);
newpassword+=str[randomchar];
}
setPassword(newpassword);
};

//for copying our password
  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Password copied to clipboard!");
  };



  return (
    <div className='w-full h-screen bg-blue-300 fixed '>
    <div className='w-200 h-100 bg-gray-800 my-30 mx-66 duration-100 fixed'>
     <h2 className='font-bold flex justify-center my-8 text-3xl text-white'>make your password !</h2>
     <div className='flex justify-center'>
     <input 
     type='text' 
     value={password} 
     className='w-150 h-15 bg-white text-1xl font-bold rounded-l-2xl text-gray-950 border-0'
     placeholder='get your password ..'
     />
    <button 
    className='w-30 h-15 rounded-1xl bg-blue-500 text-1xl font-bold rounded-r-2xl border-amber-50'
    onClick={copyPassword}
    >COPY</button>
     </div>
     <div className='my-10 flex text-white fixed'>
      <input 
      type='range'
      value={length} 
      onChange={(e)=>setLength(e.target.value)}
      className='ms-12 mt-2 cursor-pointer 
      'max={100} 
      min={8}/>
      <label 
       className='text-1xl ms-5 mt-2.5'>lenght: {length}</label> 
      <input
      type='checkbox'
      chacked={includeNumbers}
       className='w-5 h-5 ms-7 mt-2.5 '
      onChange={() => setIncludeNumbers(!includeNumbers)}
      />
      <label className='text-3xl mx-3 '>numbers</label>
      <input
      chacked={includeChars} 
      type='checkbox'
       className='w-5 h-5 ms-7 mt-2.5'
      onChange={() => setIncludeChars(!includeChars)}
      />
      <label className='text-3xl mx-3'>characters</label>
      <button 
      className='w-20 h-10 bg-blue-600 rounded-2xl border-0 font-bold text-black'
      onClick={passwordgenerator}
      >generat</button>

     </div>
    </div>
    </div>
  )
}

export default App
