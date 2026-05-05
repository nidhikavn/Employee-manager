import type { Employee, EmployeeFormData } from '../types'

const STORAGE_KEY = 'employees_data'

// Demo employees for initialization
const DEMO_EMPLOYEES: Employee[] = [
  { id: 1, employee_name: 'Tiger Nixon', employee_age: 61, employee_salary: 320800 },
  { id: 2, employee_name: 'Garrett Winters', employee_age: 63, employee_salary: 170750 },
  { id: 3, employee_name: 'Ashton Cox', employee_age: 66, employee_salary: 86000 },
  { id: 4, employee_name: 'Cedric Kelly', employee_age: 22, employee_salary: 433060 },
  { id: 5, employee_name: 'Airi Satou', employee_age: 33, employee_salary: 162700 },
]

// Get all employees from localStorage
const getStoredEmployees = (): Employee[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) {
      // Initialize with demo data if empty
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_EMPLOYEES))
      return DEMO_EMPLOYEES
    }
    return JSON.parse(data)
  } catch {
    return DEMO_EMPLOYEES
  }
}

// Save employees to localStorage
const saveEmployees = (employees: Employee[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}

export const getEmployees = async () => {
  return getStoredEmployees()
}

export const createEmployee = async (data: EmployeeFormData) => {
  const employees = getStoredEmployees()
  const newEmp: Employee = {
    id: Math.max(...employees.map(e => e.id), 0) + 1,
    employee_name: data.name,
    employee_age: +data.age,
    employee_salary: +data.salary
  }
  saveEmployees([newEmp, ...employees])
  return newEmp
}

export const updateEmployee = async (id: number, data: EmployeeFormData) => {
  const employees = getStoredEmployees()
  const updated = employees.map(e => 
    e.id === id 
      ? { ...e, employee_name: data.name, employee_age: +data.age, employee_salary: +data.salary }
      : e
  )
  saveEmployees(updated)
  return updated.find(e => e.id === id)
}

export const deleteEmployee = async (id: number) => {
  const employees = getStoredEmployees()
  saveEmployees(employees.filter(e => e.id !== id))
}