import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import Login from './components/Login'
import Register from './components/Register'
import Home from "@/pages/Home";
import Courses from '@/pages/Courses'
import CourseDetail from '@/pages/CourseDetail'
import CourseKnowledgePointDetail from '@/pages/CourseKnowledgePointDetail'
import Practice from '@/pages/Practice'
import PracticeDetail from '@/pages/PracticeDetail'
import Assessment from '@/pages/Assessment'
import AssessmentDetail from '@/pages/AssessmentDetail'
import Profile from '@/pages/Profile'
import Community from '@/pages/Community'
import Technology from '@/pages/Technology'
import KnowledgePointDetail from '@/pages/KnowledgePointDetail'
import AITraining from '@/pages/AITraining'
import AITrainingKnowledgePointDetail from '@/pages/AITrainingKnowledgePointDetail'

export default function App() {
  const { checkAuth, user, loading } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!user) {
      return <Navigate to="/login" />
    }
    return children
  }

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/courses/:courseId/lesson/:lessonId" element={<CourseKnowledgePointDetail />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/:id" element={<PracticeDetail />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/assessment/:id" element={<AssessmentDetail />} />
        <Route path="/community" element={<Community />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/technology/knowledge-point/:id" element={<KnowledgePointDetail />} />
        <Route path="/ai-training/knowledge-point/:id" element={<AITrainingKnowledgePointDetail />} />
        <Route path="/ai-training" element={<AITraining />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
