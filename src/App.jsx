/* import { useState } from 'react' */
import {useState} from 'react'
import './App.scss'
/* import reactimg from './assets/react.svg'
import { AiFillAliwangwang } from "react-icons/ai";
import Book from './components/Book' */
import MyComponent from './MyComponent'

function App() {
    let post="가산디지탈단지 맛집"
    const [message, setMessage] = useState('안녕')
  return (
    <div className='App'>
      <div className='black-nav'>
        <h4>블로그 만들거야</h4>
      </div>
      <div className="blogBody">
        <h4> style={{fontSize:'18px'}}{post}</h4>

        <MyComponent name="리액트" a="바보"/>
      </div>
      <button onClick={()=>setMessage('어서오세요')}>입장</button>
      <button onClick={()=>setMessage('안녕히가세요')}>퇴장</button>
      <h2>{message}</h2>
    </div>
  )
}





export default App
