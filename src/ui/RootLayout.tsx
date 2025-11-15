import { Outlet, Link, NavLink } from 'react-router-dom'
import { Toaster } from 'sonner'
import ThemeToggle from './ThemeToggle.tsx'
import { useAuthStore } from '../stores/auth'

export default function RootLayout() {
  const { user, signOut } = useAuthStore()
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between px-4 py-3 border-b">
        <Link to="/" className="font-semibold">Gemini Clone</Link>
        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <NavLink to="/dashboard" className={({isActive}) => isActive ? 'underline' : ''}>Dashboard</NavLink>
              <button onClick={signOut} className="text-sm text-gray-600 hover:text-gray-800">
                Sign Out
              </button>
            </>
          ) : (
            <NavLink to="/" className={({isActive}) => isActive ? 'underline' : ''}>Auth</NavLink>
          )}
          <ThemeToggle />
        </nav>
      </header>
      <main className="p-4 max-w-4xl mx-auto w-full">
        <Outlet />
      </main>
      <Toaster richColors position="top-right" />
    </div>
  )
}


