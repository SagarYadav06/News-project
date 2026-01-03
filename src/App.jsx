import React from 'react'
import NewsCard from './components/NewsCard'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import NewsDetails from './components/NewsDetails'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/news/details/:id" element={<NewsDetails />}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App