import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface SignupForm {
  name: string
  email: string
  password: string
}

export default function Signup() {
  const { signup } = useAuth()
  const navigate    = useNavigate()
  const [form, setForm]   = useState<SignupForm>({ name: '', email: '', password: '' })
  const [error, setError] = useState<string>('')

  const handle = (e: ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = () => {
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required'); return
    }
    try {
      signup(form.name, form.email, form.password)
      navigate('/dashboard')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Signup failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
          <CardDescription>Sign up to view employee data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && <p className="text-sm text-destructive">{error}</p>}
          <div className="space-y-1">
            <Label>Name</Label>
            <Input name="name" value={form.name} onChange={handle} placeholder="Jane Smith" />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input name="email" type="email" value={form.email}
              onChange={handle} placeholder="jane@example.com" />
          </div>
          <div className="space-y-1">
            <Label>Password</Label>
            <Input name="password" type="password" value={form.password}
              onChange={handle} placeholder="••••••••" />
          </div>
          <Button className="w-full" onClick={submit}>Create account</Button>
          <p className="text-sm text-center text-muted-foreground">
            Already have an account? <Link to="/login" className="underline">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
