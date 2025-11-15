import type { RouteObject } from 'react-router-dom'
import RootLayout from '../ui/RootLayout.tsx'
import AuthPage from '../screens/AuthPage.tsx'
import DashboardPage from '../screens/DashboardPage.tsx'
import ChatroomPage from '../screens/ChatroomPage.tsx'

export const AppRoutes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <AuthPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'chat/:roomId', element: <ChatroomPage /> }
    ]
  }
]

export default AppRoutes


