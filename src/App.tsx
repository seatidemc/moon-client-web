import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Toast } from '@heroui/react'
import {
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'

import { Layout } from '@/components/Layout'
import { LoadingState } from '@/components/LoadingState'
import { ForumProvider } from '@/lib/forum-store'
import { scrollToAndEmphasize } from '@/lib/scroll'
import { HomePage } from '@/pages/HomePage'

const BoardsPage = lazy(() =>
  import('@/pages/BoardsPage').then((module) => ({
    default: module.BoardsPage,
  })),
)
const NotificationsPage = lazy(() =>
  import('@/pages/NotificationsPage').then((module) => ({
    default: module.NotificationsPage,
  })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
)
const SearchPage = lazy(() =>
  import('@/pages/SearchPage').then((module) => ({
    default: module.SearchPage,
  })),
)
const ThreadPage = lazy(() =>
  import('@/pages/ThreadPage').then((module) => ({
    default: module.ThreadPage,
  })),
)
const TopicPage = lazy(() =>
  import('@/pages/TopicPage').then((module) => ({
    default: module.TopicPage,
  })),
)
const UserPage = lazy(() =>
  import('@/pages/UserPage').then((module) => ({
    default: module.UserPage,
  })),
)

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      if (document.getElementById(id)) {
        scrollToAndEmphasize(id)
        return
      }
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.search, location.hash])

  return null
}

function LazyPage({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main
          aria-busy="true"
          className="mx-auto flex min-h-80 w-full max-w-[69.25rem] items-center justify-center px-4"
        >
          <LoadingState label="正在加载页面…" />
        </main>
      }
    >
      {children}
    </Suspense>
  )
}

export default function App() {
  return (
    <ForumProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="boards"
            element={
              <LazyPage>
                <BoardsPage />
              </LazyPage>
            }
          />
          <Route
            path="topic/:slug"
            element={
              <LazyPage>
                <TopicPage />
              </LazyPage>
            }
          />
          <Route
            path="thread/:id"
            element={
              <LazyPage>
                <ThreadPage />
              </LazyPage>
            }
          />
          <Route
            path="user/:id"
            element={
              <LazyPage>
                <UserPage />
              </LazyPage>
            }
          />
          <Route
            path="notifications"
            element={
              <LazyPage>
                <NotificationsPage />
              </LazyPage>
            }
          />
          <Route
            path="search"
            element={
              <LazyPage>
                <SearchPage />
              </LazyPage>
            }
          />
          <Route
            path="*"
            element={
              <LazyPage>
                <NotFoundPage />
              </LazyPage>
            }
          />
        </Route>
      </Routes>
      <Toast.Provider placement="top" />
    </ForumProvider>
  )
}
