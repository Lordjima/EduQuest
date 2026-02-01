export type UserRole = 'user' | 'admin'

export type User = {
  id: number
  firstname: string
  lastname: string
  email: string
  phone: string | null
  adress: string | null
  zip: string | null
  city: string | null
  role: UserRole
  confirm: boolean | number // selon ton PHP (0/1 ou true/false)
}
