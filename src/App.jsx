import { NavLink, Outlet, Route, Routes } from 'react-router'
import './App.css'
import { Home } from './pages/Home'
import { FindOwners } from './pages/FindOwners'
import { OwnerDetails } from './pages/OwnerDetails'
import { OwnerForm } from './pages/OwnerForm'
import { PetForm } from './pages/PetForm'
import { VisitForm } from './pages/VisitForm'
import { VetList } from './pages/VetList'
import { NotFound } from './pages/NotFound'

function Layout() {
  return (
    <>
      <header className="navbar">
        <NavLink to="/" className="brand">
          <img src="/favicon.svg" alt="" width="28" height="28" />
          PetClinic
        </NavLink>
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/owners">Find owners</NavLink>
          <NavLink to="/vets">Veterinarians</NavLink>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
      <footer className="footer">Spring PetClinic · Spring Boot + React</footer>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="owners" element={<FindOwners />} />
        <Route path="owners/new" element={<OwnerForm />} />
        <Route path="owners/:ownerId" element={<OwnerDetails />} />
        <Route path="owners/:ownerId/edit" element={<OwnerForm />} />
        <Route path="owners/:ownerId/pets/new" element={<PetForm />} />
        <Route path="owners/:ownerId/pets/:petId/edit" element={<PetForm />} />
        <Route
          path="owners/:ownerId/pets/:petId/visits/new"
          element={<VisitForm />}
        />
        <Route path="vets" element={<VetList />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
