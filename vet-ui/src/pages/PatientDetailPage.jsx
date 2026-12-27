import { Outlet, NavLink, useParams } from 'react-router-dom';
import Card from '../components/ui/Card.jsx';
import { useEffect } from 'react';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';
import { fetchPatientById } from '../components/store/patientSlice.js';
import { useSelector, useDispatch } from 'react-redux';

export default function PatientDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch()

  const patient = useSelector((state) => state.patients.items.find((p) => p.id === Number(id)));
  const {detailsStatus, detailError} = useSelector(state=>state.patients)

  useEffect(()=>{
    dispatch(fetchPatientById(id))
  },[dispatch,id])

  return (
    <>
      <div className="page__head">
        <h1>{patient?.name}</h1>
      </div>
      <AsyncBoundary status={detailsStatus==='idle'?'loading':detailsStatus} error={detailError}>
      <Card title="Details">
        <dl className="dl">
          <div><dt>Breed</dt><dd>{patient?.breed}</dd></div>
          <div><dt>Born</dt><dd>{patient?.dateOfBirth}</dd></div>
          <div><dt>Weight</dt><dd>{patient?.weightKg} kg</dd></div>
          <div><dt>Chip</dt><dd>{patient?.chipNumber}</dd></div>
        </dl>
      </Card>
      </AsyncBoundary>
      <nav className="tabs" aria-label="Patient sections">
        <NavLink end to={`/patients/${id}`}>Appointments</NavLink>
        <NavLink to={`/patients/${id}/edit`}>Edit patient</NavLink>
      </nav>
      <Outlet />

      </>
  );
}
