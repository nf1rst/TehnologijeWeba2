import { Outlet, NavLink, useParams } from 'react-router-dom';
import Card from '../components/ui/Card.jsx';
import { useEffect, useState } from 'react';
import { patientHttp } from '../services/PatientService.jsx';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';

export default function PatientDetailPage() {
  const { id } = useParams();

  const [patient, setPatient]=useState({})
  const [errors, setErrors]=useState('')
  const [state, setState]=useState('loading')

  useEffect(()=>{
    async function loadPatientData(){
      try{
        setState('loading')
        var response= await patientHttp.getById(id)
        setPatient(response)
        setState('succeeded')
      }
      catch(err){
        setErrors(err.response?.data?.message)
        setState('failed')
      }
    }
    if(id) loadPatientData(id)
  },[id])

  return (
    <>
      <div className="page__head">
        <h1>{patient.name}</h1>
      </div>
      <AsyncBoundary status={state} error={errors}>
      <Card title="Details">
        <dl className="dl">
          <div><dt>Breed</dt><dd>{patient.breed}</dd></div>
          <div><dt>Born</dt><dd>{patient.dateOfBirth}</dd></div>
          <div><dt>Weight</dt><dd>{patient.weightKg} kg</dd></div>
          <div><dt>Chip</dt><dd>{patient.chipNumber}</dd></div>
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
