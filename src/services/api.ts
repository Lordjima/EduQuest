const API_BASE = "http://localhost/eduquestapi"

import type { User } from "@/types/user"
import type { Course } from "@/types/course"

/* ======================================================
   🔧 GENERIC REQUEST WRAPPER
   ====================================================== */

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  })

  let data: any = null
  try {
    data = await res.json()
  } catch (e) {
    data = {}
  }

  if (!res.ok) {
    const msg = data?.error || `HTTP ${res.status}`
    throw new Error(msg)
  }

  return data as T
}

/* ======================================================
   🔐 USERS API
   ====================================================== */

export const api = {
  /* SESSION */
  me: () =>
    request<{ ok: true; user: User | null }>("/users.php?action=me"),

  login: (payload: { email: string; password: string }) =>
    request<{ ok: true; user: User }>("/users.php?action=login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  register: (payload: {
    firstname: string
    lastname: string
    email: string
    password: string
    phone?: string
    adress?: string
    zip?: string
    city?: string
  }) =>
    request<{ ok: true; message: string }>("/users.php?action=register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  logout: () =>
    request<{ ok: true }>("/users.php?action=logout", {
      method: "POST",
      body: JSON.stringify({}),
    }),

  /* ADMIN — LIST USERS */
  listUsers: () =>
    request<{ ok: true; users: User[] }>("/users.php?action=list"),

  /* ====================================================
     📚 COURSES API
     ==================================================== */

  listCourse: () =>
    request<{ ok: true; courses: Course[] }>("/courses.php"),

  getCourseById: (id: number) =>
    request<{ ok: true; course: Course }>(`/courses.php?id=${id}`),

  createCourse: (payload: {
    title: string
    description?: string
    img?: string
    price: number
  }) =>
    request<{ ok: true; course: Course }>("/courses.php", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  removeCourse: (id: number) =>
    request<{ ok: true; message: string }>(`/courses.php?id=${id}`, {
      method: "DELETE",
    }),
}
