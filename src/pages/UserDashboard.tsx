import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useAuth } from '../auth/AuthContext'
import type { Employee } from '../types'
import { getEmployees } from '../services/employeeApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function UserDashboard() {
  const { user, logout } = useAuth()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch]       = useState<string>('')

  useEffect(() => {
    getEmployees()
      .then((employees: any) => {
        setEmployees(Array.isArray(employees) ? employees : [])
      })
      .catch(() => {
        setEmployees([])
      })
  }, [])

  const filtered = employees.filter(e =>
    e.employee_name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-medium">Employee Manager</span>
          <Badge variant="secondary">Viewer</Badge>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">{user?.name}</span>
          <Button size="sm" variant="outline" onClick={logout}>Logout</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-4">
        <Input placeholder="Search employees..." value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} className="max-w-xs" />

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Salary</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(e => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.employee_name}</TableCell>
                  <TableCell>{e.employee_age}</TableCell>
                  <TableCell>${e.employee_salary.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  )
}