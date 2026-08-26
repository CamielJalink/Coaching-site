import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './layouts/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Approach } from './pages/Approach'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

// createBrowserRouter (the "data router" API) rather than the older
// <BrowserRouter><Routes>...</Routes></BrowserRouter> nesting — it's
// what React Router's own docs recommend for new projects, and it's
// what lets us add per-route data loading later without restructuring.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'approach', element: <Approach /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
