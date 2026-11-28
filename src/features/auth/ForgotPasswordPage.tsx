import { useState, type FormEvent } from 'react'
import { ArrowLeft, KeyRound, Lock, Mail } from 'lucide-react'
import { useNavigate } from 'react-router'

import { AuthCard } from '@/components/layout/AuthCard'
import { Button } from '@/components/ui/Button'
import { TextField } from '@/components/ui/TextField'
import { routes } from '@/routes'
import { showToast } from '@/store/toastStore'

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [codeSent, setCodeSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!codeSent) {
      if (!email.includes('@')) return showToast('Enter your admin email')
      setCodeSent(true)
      return
    }
    if (!/^\d{6}$/.test(code.trim()) || password.length < 8) {
      return showToast('Enter the 6 digit code and a password of 8 or more characters')
    }
    showToast('Password changed, log in')
    navigate(routes.login)
  }

  return (
    <AuthCard
      title="Reset password"
      subtitle={codeSent ? `We sent a 6 digit code to ${email}.` : 'Enter your admin email and we will send you a code.'}
    >
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          readOnly={codeSent}
          autoFocus
        />
        {codeSent && (
          <>
            <TextField
              label="6 digit code"
              icon={KeyRound}
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              autoFocus
            />
            <TextField
              label="New password"
              type="password"
              icon={Lock}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </>
        )}
        <Button type="submit" variant="primary" size="lg" block>
          {codeSent ? 'Save new password' : 'Send code'}
        </Button>
      </form>
      <Button variant="ghost" size="lg" block onClick={() => navigate(routes.login)}>
        <ArrowLeft size={16} />
        Back to log in
      </Button>
      <p className="text-center type-caption">5 wrong tries locks the login for 15 minutes.</p>
    </AuthCard>
  )
}
