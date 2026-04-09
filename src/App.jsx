import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { JobProvider } from './context/JobContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Pipeline from './pages/Pipeline'
import AllJobs from './pages/AllJobs'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import JDAnalyzer from './pages/JDAnalyzer'

export default function App() {
  return (
    <JobProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', height: '100vh' }}>
          <Sidebar />
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/pipeline" element={<Pipeline />} />
              <Route path="/all" element={<AllJobs />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
              <Route path="/jd" element={<JDAnalyzer />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </JobProvider>
  )
}