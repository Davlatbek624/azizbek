import React, { lazy, Suspense } from 'react'
import Navbar from './components/header/Navbar'
import Footer from './components/footer/Footer'
import { Route, Routes } from 'react-router-dom'
import PageTitle from './components/pagetitle/PageTitle'
import AboutDetail from './components/about/AboutDetail'
import AboutDetailPage from './pages/AboutDetailPage'
import AboutItemPage from './pages/AboutItemPage'
import About from './components/about/About'
const HomePage = lazy(() => import('./pages/HomePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))


export default function App() {
  return (
    <>
      <Navbar />
      <Suspense fallback="Loading...">
        <Routes>
          <Route path='/' element={<>
            <PageTitle title="Home" />
            <HomePage />
          </>} />
          <Route path="/about" element={<><PageTitle title="About" /><AboutPage /></>} >
            <Route index element={ <About/>} />
            <Route path='detail' element={<>
              <PageTitle title="About Detail" /> <AboutDetailPage />
            </>} />
            <Route path='item' element={<>
              <PageTitle title="About Item" /> <AboutItemPage />
            </>} />
          </Route>
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </>

  )
}
