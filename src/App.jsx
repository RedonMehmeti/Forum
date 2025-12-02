import { useState } from 'react'

import './App.css'

function App() {


  return (
    <>
    <div className='categoria'>
     <div className='Matematika'>
      <a href="Matematika" className='M'>Matematika</a>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio pariatur amet animi laborum voluptatibus cupiditate!</p>
      <hr />
     </div>
     <div className='Fizika'>
      <a href="Fizika" className='F'>Fizika</a>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, suscipit. Eveniet deleniti officiis laboriosam doloremque.</p>
      <hr />
     </div>
      <div className='Kimia'>
        <a href="Kimia" className='K'>Kimia</a>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit quisquam officiis iure adipisci possimus exercitationem?
          <hr />
        </p>
      </div>
       <div className='Biologjia'>
        <a href="Biologjia" className='B'>Biologjia</a>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo saepe voluptatem veritatis nam, aliquam commodi.</p>
        <hr />
       </div>
        <div className='Psikologjia'>
          <a href="Psikologjia" className='P'>Psikologjia</a>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi vero ullam sequi voluptatum blanditiis cumque.</p>
          <hr />
        </div>
        </div>
    </>
  )
}

export default App
