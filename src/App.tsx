import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import SchemesPage from './pages/SchemesPage'
import SchemePage from './pages/SchemePage'
import AboutPage from './pages/AboutPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="skema" element={<SchemesPage />} />
          <Route path="skema/:id" element={<SchemePage />} />
          <Route path="tentang" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
