import { useState, type FormEvent } from 'react'
import { Lock, Mail } from 'lucide-react'
import { useNavigate } from 'react-router'

import { AuthCard } from '@/components/layout/AuthCard'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { routes } from '@/routes'
import { useAuthStore } from '@/store/authStore'

export function LoginPage() {
  const logIn = useAuthStore((s) => s.logIn)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setError(logIn(email, password))
  }

  return (
    <AuthCard title="Welcome back" subtitle="Log in with your admin account to continue.">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          placeholder="admin@teamify.app"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoFocus
        />
        <TextField
          label="Password"
          type="password"
          icon={Lock}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error}
        />
        <div className="-mt-1 flex justify-end">
          <Button variant="text" size="sm" onClick={() => navigate(routes.forgotPassword)}>
            Forgot password?
          </Button>
        </div>
        <Button type="submit" variant="primary" size="lg" block>
          Log in
        </Button>
      </form>
    </AuthCard>
  )
}
