import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../components/store/authSlice';

export default function AppLayout() {
  const user = useSelector(state=>state.auth.user)
  const navigate = useNavigate()
  const dispatch = useDispatch()

    function handleLogout(){
      dispatch(logout())
      navigate('/login')
    }
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <Link to="/" className="brand">Vet Clinic</Link>
        <nav aria-label="Main" className="topbar__nav">
          <NavLink to="/patients">Patients</NavLink>
          <NavLink to="/appointments/new">Book Appointment</NavLink>
          {user && user.role==='staff'?
          <NavLink to="/species/manage">Species Management</NavLink>:
          <></>
          }
        </nav>
        <div className="topbar__user">
          {user ? (
            <>
              <span>{user.name}</span>
              <button type="button" className="btn btn--ghost red" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <Link to="/login" className="btn btn--ghost">Log in</Link>
          )}
        </div>
      </header>
      <main id="main" className="page">
        <Outlet />
      </main>
    </>
  );
}
