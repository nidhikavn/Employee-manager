import axios from 'axios'
import type { Employee, EmployeeFormData } from '../types'

const BASE = 'https://dummy.restapiexample.com/api/v1'

interface ApiResponse<T> {
  status: string
  data: T
}

export const getEmployees = () =>
  axios.get<ApiResponse<Employee[]>>(`${BASE}/employees`)

export const createEmployee = (data: EmployeeFormData) =>
  axios.post<ApiResponse<{ id: number }>>(`${BASE}/create`, data)

export const updateEmployee = (id: number, data: EmployeeFormData) =>
  axios.put<ApiResponse<Employee>>(`${BASE}/update/${id}`, data)

export const deleteEmployee = (id: number) =>
  axios.delete<ApiResponse<null>>(`${BASE}/delete/${id}`)