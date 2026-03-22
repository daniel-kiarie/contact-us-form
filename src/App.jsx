import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <form className='contact-card'>
        <h2>Contact Us</h2>

        <label>Full Name</label>
        <input type="text" placeholder='Your Name' required />

        <label >Email Address</label>
        <input type="text" placeholder='Your Email' required />

        <label>Subject</label>
        <input type="text" placeholder='Subject' />

        <label>Message</label>
        <textarea rows="5" placeholder='Write your message ....' required></textarea>

        <button type='submit'>Send Message</button>
      </form>
    </>
  )
}

export default App
