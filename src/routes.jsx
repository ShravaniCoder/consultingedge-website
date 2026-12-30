import { lazy } from 'react'
import MainLayout from '@/layouts/MainLayout'

const page = (load) => {
  const Page = lazy(load)
  return <Page />
}

export const routes = [
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: page(() => import('@/pages/Home')) },
      { path: '/about-us/', element: page(() => import('@/pages/About')) },
      { path: '/services/', element: page(() => import('@/pages/Services')) },
      { path: '/services/:slug/', element: page(() => import('@/pages/ServiceDetail')) },
      { path: '/publications/', element: page(() => import('@/pages/Publications')) },
      { path: '/contact/', element: page(() => import('@/pages/Contact')) },
      { path: '*', element: page(() => import('@/pages/NotFound')) },
    ],
  },
]
