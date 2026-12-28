import Card from '../components/ui/Card.jsx';
import AppointmentList from '../components/appointments/AppointmentList.jsx';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllAppointmentsByUserId, updateAppointmentStatus } from '../components/store/appointmentSlice.js';

export default function PatientAppointmentsTab() {

  const {id}= useParams(); //https://stackoverflow.com/questions/57444203/get-id-from-url-in-react-js
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const {items, status, error}= useSelector(state=>state.appointments)
  const [actionError, setActionError]=useState('')

  const appointments = items.filter(a=>a.patientId===Number(id))

  useEffect(()=>{
    dispatch(fetchAllAppointmentsByUserId(id))
  }, [dispatch,id])


  async function changeStatus(appointment, newStatus){
    try{
      setActionError('')
      const {id, ...rest}=appointment
      const updated = {...rest, status:newStatus}
      await dispatch(updateAppointmentStatus({id: appointment.id, data:updated})).unwrap()
    }
    catch(err){
      setActionError(err)
    }
  }

  async function handleNewAppointment(){
    navigate("/appointments/new")
  }
  return (
    <AsyncBoundary status={status==='idle'?'loading':status} error={error} emptyHint="Book the first appointment for this patient" emptyTitle='No appointments yet'>
    <Card title="Appointments" actions={<button type="button" className="btn" onClick={handleNewAppointment}>Book appointment</button>}>
      {error && <p className="field__error" role="alert">{error}</p>}
        <AppointmentList appointments={appointments} canEdit onCancel={ a=>changeStatus(a, 'cancelled')} onMarkDone={a=>changeStatus(a,'done')} />

    </Card>
    </AsyncBoundary>
  );
}
