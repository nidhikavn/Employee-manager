import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useAuth } from '../auth/AuthContext'
import type { Employee, EmployeeFormData } from '../types'
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../services/employeeApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const emptyForm: EmployeeFormData = { name: '', age: '', salary: '' }

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch]       = useState<string>('')
  const [open, setOpen]           = useState<boolean>(false)
  const [editing, setEditing]     = useState<Employee | null>(null)
  const [form, setForm]           = useState<EmployeeFormData>(emptyForm)

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    try {
      const res = await getEmployees()
      setEmployees(res.data.data)
    } catch { console.error('Failed to load employees') }
  }

  const handle = (e: ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const openCreate = () => { setEditing(null); setForm(emptyForm); setOpen(true) }

  const openEdit = (emp: Employee) => {
    setEditing(emp)
    setForm({
      name:   emp.employee_name,
      age:    String(emp.employee_age),
      salary: String(emp.employee_salary),
    })
    setOpen(true)
  }

  const save = async () => {
    try {
      if (editing) {
        await updateEmployee(editing.id, form)
        setEmployees(prev => prev.map(e => e.id === editing.id
          ? { ...e, employee_name: form.name, employee_age: +form.age, employee_salary: +form.salary }
          : e))
      } else {
        const res = await createEmployee(form)
        const newEmp: Employee = {
          id: res.data.data.id,
          employee_name:   form.name,
          employee_age:    +form.age,
          employee_salary: +form.salary,
        }
        setEmployees(prev => [newEmp, ...prev])
      }
    } catch { console.error('Save failed') }
    setOpen(false)
  }

  const remove = async (id: number) => {
    try {
      await deleteEmployee(id)
      setEmployees(prev => prev.filter(e => e.id !== id))
    } catch { console.error('Delete failed') }
  }

  const filtered = employees.filter(e =>
    e.employee_name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-medium">Employee Manager</span>
          <Badge>Admin</Badge>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">{user?.name}</span>
          <Button size="sm" variant="outline" onClick={logout}>Logout</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-4">
        <div className="flex items-center justify-between">
          <Input placeholder="Search employees..." value={search}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} className="max-w-xs" />
          <Button onClick={openCreate}>+ Add Employee</Button>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(e => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.employee_name}</TableCell>
                  <TableCell>{e.employee_age}</TableCell>
                  <TableCell>${e.employee_salary.toLocaleString()}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="sm" variant="outline" onClick={() => openEdit(e)}>Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => remove(e.id)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="grid gap-1">
              <Label>Name</Label>
              <Input name="name" value={form.name} onChange={handle} placeholder="Jane Smith" />
            </div>
            <div className="grid gap-1">
              <Label>Age</Label>
              <Input name="age" type="number" value={form.age} onChange={handle} placeholder="28" />
            </div>
            <div className="grid gap-1">
              <Label>Salary</Label>
              <Input name="salary" type="number" value={form.salary} onChange={handle} placeholder="60000" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
