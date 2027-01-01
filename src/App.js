import './App.css'

import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LoadingBar from 'react-top-loading-bar'
import NavBar from './components/NavBar'
import News from './components/News'
import categories from './categories'

const PAGE_SIZE = 12
const COUNTRY = 'in'

const App = () => {
  const [mode, setMode] = useState('light')
  const [progress, setProgress] = useState(0)
  const apiKey = process.env.REACT_APP_NEWS_API

  const toggleMode = () => {
    const nextMode = mode === 'light' ? 'dark' : 'light'
    setMode(nextMode)
    document.documentElement.setAttribute('data-bs-theme', nextMode) // Bootstrap restyles the whole page
  }

  // The key makes React start a fresh News page (and a fresh request) when the category changes.
  const newsPage = (category) => (
    <News
      key={category}
      mode={mode}
      setProgress={setProgress}
      apiKey={apiKey}
      pageSize={PAGE_SIZE}
      country={COUNTRY}
      category={category}
    />
  )

  return (
    <div>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <NavBar mode={mode} toggleMode={toggleMode} />
        <LoadingBar color="#f11946" progress={progress} />
        <Routes>
          <Route path="/" element={newsPage('general')} />
          {categories.map((category) => (
            <Route key={category} path={`/${category}`} element={newsPage(category)} />
          ))}
        </Routes>
      </Router>
    </div>
  )
}

export default App
