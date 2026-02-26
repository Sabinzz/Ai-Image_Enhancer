import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './components/Home'


function App() {
 

  return (
   <div className='flex flex-col bg-gray-100 items-center justify-center h-screen w-screen'>
<div className='flex flex-col mb-3'>
<h1 className='font-bold text-4xl'>AI Image Enhancer</h1>
<h2 className='text-gray-500 text-sm'>Upload your Image and let AI enhance to in seconds!</h2>
</div>
<div>
  <Home/>
</div>
<div>
  <h2 className='text-gray-300 text-sm'>Powered By @SheriyansAI</h2>
</div>

   </div>
  )
}

export default App
