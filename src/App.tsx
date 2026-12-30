import { HashRouter, Link, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { ActionLink, Eyebrow, PageTitle } from './components/SharedUi'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TaskDetailsPage } from './pages/TaskDetailsPage'
import { TaskFormPage } from './pages/TaskFormPage'
import { TasksPage } from './pages/TasksPage'
import { useAuthStore } from './stores/authStore'

function Layout() {
  const token = useAuthStore(state => state.token)
  const logout = useAuthStore(state => state.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return <>
    <header>
      <Link className="brand" to="/">Daymark</Link>
      <nav aria-label="Primary">
        <NavLink to="/">Home</NavLink>
        {token
          ? <>
            <NavLink to="/tasks">Tasks</NavLink>
            <button className="text-button" type="button" onClick={handleLogout}>Sign out</button>
          </>
          : <NavLink to="/login">Sign in</NavLink>}
      </nav>
    </header>
    <main><Outlet /></main>
  </>
}

function Home() {
  const token = useAuthStore(state => state.token)

  return <section className="home-panel" aria-labelledby="home-heading">
    <div className="home-copy">
      <Eyebrow>Personal task manager</Eyebrow>
      <PageTitle id="home-heading">Plan your day</PageTitle>
      <p>Keep everyday work in one clear list, with enough detail to know what to do next.</p>
      <div className="home-actions">
        <ActionLink to={token ? '/tasks' : '/login'}>
          {token ? 'View tasks →' : 'Sign in to view tasks →'}
        </ActionLink>
        <span className="home-note">Simple, focused and session-only.</span>
      </div>
    </div>
    <aside className="home-card" aria-label="Daymark features">
      <span className="home-card-mark" aria-hidden="true">✦</span>
      <h2>A calmer starting point</h2>
      <p>Search, edit and complete the tasks that matter today.</p>
    </aside>
  </section>
}

export function App() {
  return <HashRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="tasks" element={<TasksPage />} />
          <Route path="tasks/new" element={<TaskFormPage />} />
          <Route path="tasks/:taskId" element={<TaskDetailsPage />} />
          <Route path="tasks/:taskId/edit" element={<TaskFormPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </HashRouter>
}
