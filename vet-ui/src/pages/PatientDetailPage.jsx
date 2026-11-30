import { Outlet, NavLink, useParams } from 'react-router-dom';
import Card from '../components/ui/Card.jsx';
import { useEffect, useState } from 'react';
import { patientHttp } from '../services/patientService.jsx';

export default function PatientDetailPage() {
  const { id } = useParams();
  const status = 'succeeded';

  const [fetching, setFetching]=useState(false)
  const [patient, setPatient]=useState({})
  const [errors, setErrors]=useState('')

  useEffect(()=>{
    async function loadPatientData(){
      try{
        setFetching(true)
        var response= await patientHttp.getById(id)
        setPatient(response)
      }
      catch(err){
        setErrors(err.response?.data?.message)
      }
      finally{
        setFetching(false)
      }
    }
    if(id) loadPatientData(id)
  },[id])

  return (
    <>
      <div className="page__head">
        <h1>{patient.name}</h1>
      </div>
      <Card title="Details">
        <dl className="dl">
          <div><dt>Breed</dt><dd>{patient.breed}</dd></div>
          <div><dt>Born</dt><dd>{patient.dateOfBirth}</dd></div>
          <div><dt>Weight</dt><dd>{patient.weightKg} kg</dd></div>
          <div><dt>Chip</dt><dd>{patient.chipNumber}</dd></div>
        </dl>
      </Card>
      <nav className="tabs" aria-label="Patient sections">
        <NavLink end to={`/patients/${id}`}>Appointments</NavLink>
        <NavLink to={`/patients/${id}/edit`}>Edit patient</NavLink>
      </nav>
      <Outlet />
      </>
  );
}
