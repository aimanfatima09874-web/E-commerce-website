import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useAuth } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'

function AuthForm() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setMessage(null)
    setSubmitting(true)

    const action =
      mode === 'login'
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({ email, password })

    const { error } = await action

    if (error) {
      setError(error.message)
    } else if (mode === 'signup') {
      setMessage('Signup successful! Check your email to confirm, then log in.')
    }
    setSubmitting(false)
  }

  return (
    <div className="auth-box">
      <h2>{mode === 'login' ? 'Log In' : 'Sign Up'}</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </label>

        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}

        <button className="btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Sign Up'}
        </button>
      </form>

      <p className="switch-mode">
        {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
        <button className="btn-link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Sign up' : 'Log in'}
        </button>
      </p>
    </div>
  )
}

function AddProductForm() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: '', description: '', price: '', image_url: '' })
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setSubmitting(true)

    const { error } = await supabase.from('products').insert({
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image_url: form.image_url || null,
      user_id: user.id,
    })

    if (error) {
      setError(error.message)
    } else {
      setSuccess('Product added! Check the Home page.')
      setForm({ name: '', description: '', price: '', image_url: '' })
    }
    setSubmitting(false)
  }

  return (
    <div className="auth-box">
      <h2>Add a New Product</h2>
      <p className="muted">Signed in as {user.email}</p>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Product Name
          <input name="name" required value={form.name} onChange={handleChange} />
        </label>
        <label>
          Description
          <textarea name="description" rows={3} value={form.description} onChange={handleChange} />
        </label>
        <label>
          Price (USD)
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            required
            value={form.price}
            onChange={handleChange}
          />
        </label>
        <label>
          Image URL (optional)
          <input name="image_url" value={form.image_url} onChange={handleChange} placeholder="https://..." />
        </label>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button className="btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  )
}

export default function Portal() {
  return (
    <main className="page center-page">
      <ProtectedRoute fallback={<AuthForm />}>
        <AddProductForm />
      </ProtectedRoute>
    </main>
  )
}
