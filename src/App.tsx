import { Routes, Route } from 'react-router-dom'
import ActivityPage from './pages/ActivityPage'
import BabyPerspectivePage from './pages/BabyPerspectivePage'
import RecordingPage from './pages/RecordingPage'
import ResultDetailPage from './pages/ResultDetailPage'
import SnapPage from './pages/SnapPage'
import DualViewResultPage from './pages/DualViewResultPage'
import FunnyResultPage from './pages/FunnyResultPage'
import PolaroidResultPage from './pages/PolaroidResultPage'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<ActivityPage />} />
        <Route path="/baby-perspective" element={<BabyPerspectivePage />} />
        <Route path="/recording" element={<RecordingPage />} />
        <Route path="/result/:id" element={<ResultDetailPage />} />
        <Route path="/snap" element={<SnapPage />} />
        <Route path="/dual-view-result" element={<DualViewResultPage />} />
        <Route path="/funny-result" element={<FunnyResultPage />} />
        <Route path="/polaroid-result" element={<PolaroidResultPage />} />
      </Routes>
    </div>
  )
}

export default App 