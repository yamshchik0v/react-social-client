import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import { store } from './app/store/index.ts'
import { Provider } from 'react-redux'
import { HeroUIProvider } from '@heroui/react'
import './index.css'
import { ThemeContextProvider } from './components/theme-provider/index.tsx'
import { Auth } from './pages/auth/index.tsx'
import { Layout } from './components/layout/index.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Posts } from './pages/posts/index.tsx'
import { CurrentPost } from './pages/current-post/index.tsx'
import { UserProfile } from './pages/user-profile/index.tsx'
import { Following } from './pages/following/index.tsx'
import { Followers } from './pages/followers/index.tsx'
import { AuthGuard } from './features/user/authGuard.tsx'
import { NotFound } from './pages/404/index.tsx'
import { Users } from './pages/users/index.tsx'
// import App from './App.tsx'

const router = createBrowserRouter([
  {
    path: '/auth',
    element: <Auth />,
  },
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '', element: <Posts /> },
      { path: '/post/:id', element: <CurrentPost /> },
      { path: '/users', element: <Users /> },
      { path: '/users/:id', element: <UserProfile /> },
      { path: '/followers', element: <Followers /> },
      { path: '/following', element: <Following /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <HeroUIProvider>
        <ThemeContextProvider>
          <AuthGuard>
            <RouterProvider router={router} />
          </AuthGuard>
        </ThemeContextProvider>
      </HeroUIProvider>
    </Provider>
  </StrictMode>
)
