import { createContext, useContext, useEffect, useState } from 'react'
import { storage } from '../utils/storage'

// Autentikasi tiruan (mock) untuk prototipe — data disimpan di localStorage browser.
// Saat ada backend, ganti fungsi login/register dengan pemanggilan API.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => storage.get('users', []))
  const [user, setUser] = useState(() => storage.get('session', null))
  const [orders, setOrders] = useState(() => storage.get('orders', []))
  const [requests, setRequests] = useState(() => storage.get('requests', []))

  useEffect(() => {
    storage.set('users', users)
  }, [users])
  useEffect(() => {
    if (user) storage.set('session', user)
    else storage.remove('session')
  }, [user])
  useEffect(() => {
    storage.set('orders', orders)
  }, [orders])
  useEffect(() => {
    storage.set('requests', requests)
  }, [requests])

  const register = ({ name, email, phone, password }) => {
    const e = email.trim().toLowerCase()
    if (users.some((u) => u.email === e)) return { ok: false, message: 'Email sudah terdaftar. Silakan masuk.' }
    const newUser = { name: name.trim(), email: e, phone: phone.trim(), password, address: '', city: '', postal: '', joined: new Date().toISOString() }
    setUsers((prev) => [...prev, newUser])
    const { password: _pw, ...session } = newUser
    setUser(session)
    return { ok: true }
  }

  const login = ({ identifier, password }) => {
    const id = identifier.trim().toLowerCase()
    const found = users.find((u) => u.email === id || u.phone.replace(/\D/g, '') === id.replace(/\D/g, ''))
    if (!found) return { ok: false, message: 'Akun tidak ditemukan. Daftar terlebih dahulu.' }
    if (found.password !== password) return { ok: false, message: 'Password salah. Coba lagi.' }
    const { password: _pw, ...session } = found
    setUser(session)
    return { ok: true }
  }

  // Masuk cepat lewat tombol sosial (simulasi)
  const socialLogin = (provider) => {
    const session = {
      name: `Pengguna ${provider}`,
      email: `pengguna.${provider.toLowerCase()}@contoh.id`,
      phone: '',
      address: '',
      city: '',
      postal: '',
      joined: new Date().toISOString(),
    }
    setUser(session)
  }

  const logout = () => setUser(null)

  const updateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }))
    setUsers((prev) => prev.map((u) => (u.email === user.email ? { ...u, ...data } : u)))
  }

  const addOrder = (order) => setOrders((prev) => [order, ...prev])
  const addRequest = (req) => setRequests((prev) => [req, ...prev])

  const myOrders = user ? orders.filter((o) => o.email === user.email) : []
  const myRequests = user ? requests.filter((r) => r.email === user.email) : []

  return (
    <AuthContext.Provider
      value={{ user, register, login, socialLogin, logout, updateProfile, addOrder, addRequest, myOrders, myRequests }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
