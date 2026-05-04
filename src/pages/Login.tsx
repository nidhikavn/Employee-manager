import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface LoginForm {
  email: string
  password: string
}

export default function Login() {
  const { login } = useAuth()
  const navigate   = useNavigate()
  const [form, setForm]   = useState<LoginForm>({ email: '', password: '' })
  const [error, setError] = useState<string>('')

  const handle = (e: ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = () => {
    try {
      const user = login(form.email, form.password)
      navigate(user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Enter your credentials to continue</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && <p className="text-sm text-destructive">{error}</p>}
          <div className="space-y-1">
            <Label>Email</Label>
            <Input name="email" type="email" value={form.email}
              onChange={handle} placeholder="admin@demo.com" />
          </div>
          <div className="space-y-1">
            <Label>Password</Label>
            <Input name="password" type="password" value={form.password}
              onChange={handle} placeholder="••••••••" />
          </div>
          <Button className="w-full" onClick={submit}>Sign in</Button>
          <p className="text-sm text-center text-muted-foreground">
            No account? <Link to="/signup" className="underline">Sign up</Link>
          </p>
          <div className="text-xs text-muted-foreground border rounded p-2 space-y-1">
            <p>Admin: admin@demo.com / admin123</p>
            <p>User:  user@demo.com  / user123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}