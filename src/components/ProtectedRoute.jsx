import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, fallback }) {
  const { user, loading } = useAuth()

  if (loading) return <p className="center-msg">Loading...</p>
  if (!user) return fallback
  return children
}
