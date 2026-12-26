import { HashRouter, Link, NavLink, Outlet, Route, Routes } from 'react-router-dom'
import { TasksPage } from './pages/TasksPage'

function Layout() {
  return <>
    <header>
      <strong>Daymark</strong>
      <nav aria-label="Main">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
      </nav>
    </header>
    <main><Outlet /></main>
  </>
}

function Home() {
  return <>
    <p className="eyebrow">Personal task manager</p>
    <h1>Plan your day</h1>
    <p>Keep everyday work in one clear list.</p>
    <Link className="primary-link" to="/tasks">View tasks →</Link>
  </>
}

export function App() {
  return <HashRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="*" element={<><h1>Page not found</h1><Link to="/">Return home</Link></>} />
      </Route>
    </Routes>
  </HashRouter>
}
