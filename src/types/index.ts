export type Role = 'admin' | 'user'

export interface User {
  id: number
  name: string
  email: string
  role: Role
}

export interface AuthAccount extends User {
  password: string
}

export interface Employee {
  id: number
  employee_name: string
  employee_age: number
  employee_salary: number
}

export interface EmployeeFormData {
  name: string
  age: string
  salary: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => User
  signup: (name: string, email: string, password: string) => User
  logout: () => void
}