import { Routes, Route, NavLink } from "react-router-dom"
import { Termekek } from "./pages/Termekek"
import { EgyTermek } from "./pages/TermekById"
import { UjTermek } from "./pages/NewTermek"
import {DelTermek} from "./pages/DeleteTermek"
import {UpdTermekek} from "./pages/UpdateTermekek"

import './App.css'
export const App = () => {
  return (
    <>
    <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/">Menü</NavLink>
    {/* Hamburger gomb */}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item">
  <NavLink to={'/'} className={({isActive}) => 
    "nav-link" + (isActive ? " active" : "")}>
    <i className="bi bi-list-ul me-1"></i>Termékek
  </NavLink>
</li>
<li className="nav-item">
  <NavLink to={'/newtermek'} className={({isActive}) => 
    "nav-link" + (isActive ? " active" : "")}>
    <i className="bi bi-plus-circle me-1"></i>Új termék
  </NavLink>
</li>
        </ul>
      </div>
      </div>
    </nav>
      <h1>Termékek - feladat</h1>
      
        <Routes>
          <Route path="/" element={<Termekek />} />
          <Route path="/newtermek" element={<UjTermek />} />
          <Route path="/termekbyid/:termekId" element={<EgyTermek />} />
          <Route path="/updatetermek/:id" element={<UpdTermekek />} />
          <Route path="/deletetermek/:id" element={<DelTermek />} />
          <Route path="*" element={<h2>404 - Nincs ilyen oldal!</h2>} />
        </Routes>
    </>
  )
}

export default App