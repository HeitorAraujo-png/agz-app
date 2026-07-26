import type {
  CalendarCell,
  ClubEvent,
  CreatedMember,
  DashboardMetrics,
  Dependent,
  MemberProfile,
  Reservation,
  Session,
} from '@/types/domain'

const baseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/v1'

async function request<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })
  if (response.status === 401 && retry && path !== '/auth/refresh') {
    const refreshed = await fetch(`${baseUrl}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    })
    if (refreshed.ok) return request<T>(path, init, false)
  }
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null
    throw new Error(body?.message ?? 'Não foi possível concluir a solicitação.')
  }
  if (response.status === 204) return undefined as T
  const body = await response.text()
  return (body ? (JSON.parse(body) as T) : undefined) as T
}

export const api = {
  async getSession(): Promise<Session | null> {
    try {
      return await request<Session>('/auth/session')
    } catch {
      return null
    }
  },
  login(username: string, memberId: string, password: string) {
    return request<Session>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, memberId, password }),
    })
  },
  logout() {
    return request<void>('/auth/logout', { method: 'POST' })
  },
  changePassword(password: string, confirmation: string) {
    return request<Session>('/auth/password/change', {
      method: 'POST',
      body: JSON.stringify({ password, confirmation }),
    })
  },
  requestPasswordReset(email: string) {
    return request<void>('/auth/password-reset', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  },
  resetPassword(token: string, password: string, confirmation: string) {
    return request<void>(`/auth/password-reset/${encodeURIComponent(token)}`, {
      method: 'POST',
      body: JSON.stringify({ password, confirmation }),
    })
  },
  getCalendar(year: number, month: number) {
    return request<CalendarCell[]>(`/calendar?year=${year}&month=${month}`)
  },
  getReservations(_memberId: string) {
    return request<Reservation[]>('/reservations')
  },
  getDependents() {
    return request<Dependent[]>('/dependents')
  },
  createDependent(name: string) {
    return request<Dependent>('/dependents', {
      method: 'POST',
      body: JSON.stringify({ name }),
    })
  },
  getEvents() {
    return request<ClubEvent[]>('/events?upcoming=true')
  },
  createEvent(name: string, date: string) {
    return request<ClubEvent>('/events', {
      method: 'POST',
      body: JSON.stringify({ name, date }),
    })
  },
  createMember(data: {
    username: string
    memberId: string
    email: string
    password: string
    level: 'USER' | 'ORGANIZER'
    phone?: string
  }) {
    return request<CreatedMember>('/members', { method: 'POST', body: JSON.stringify(data) })
  },
  getDashboard(year: number, month: number) {
    return request<DashboardMetrics>(`/dashboard?year=${year}&month=${month}`)
  },
  async getReservationForDate(_memberId: string, date: string) {
    return request<Reservation | null>(`/reservations/${date}`)
  },
  async getAvailableKiosks(date: string) {
    return (await request<{ kiosks: number[] }>(`/availability?date=${date}`)).kiosks
  },
  createReservation(_memberId: string, date: string, kioskNumber: number, dependentIds: number[]) {
    return request<Reservation>('/reservations', {
      method: 'POST',
      body: JSON.stringify({ date, kioskNumber, dependentIds }),
    })
  },
  cancelReservation(id: string) {
    return request<void>(`/reservations/${id}`, { method: 'DELETE' })
  },
}

export type { MemberProfile }
