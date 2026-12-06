import Card from '../components/ui/Card.jsx';
import AppointmentList from '../components/appointments/AppointmentList.jsx';
import { useEffect, useState } from 'react';
import { appointmentHttp } from '../services/AppointmentsService.jsx';
import { Link, NavLink, useParams } from 'react-router-dom';
import { patientHttp } from '../services/PatientService.jsx';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';

export default function PatientAppointmentsTab() {

  const [patientAppointments, setPatientAppointments]=useState([])
  const [errors, setErrors]=useState('')
  const [serverError, setServerError]=useState('')
  const {id}= useParams(); //https://stackoverflow.com/questions/57444203/get-id-from-url-in-react-js
  const [status, setStatus]=useState('loading')

  useEffect(()=>{
    async function loadAppointments(){
      try{
        setStatus('loading')
        setErrors('')

        const res = await patientHttp.getAppointmentsByPatientId(id)
        setPatientAppointments(res)
      }
      catch(err){
        setErrors(err.response?.data?.message);
      }
      finally{
        setStatus('succeeded')
      }
    }
    if(id) loadAppointments()
  }, [id])

  async function handleCancel(appointment){
    console.log(appointment)
  }
  async function handleMarkDone(appointment){
    console.log(appointment)
    // var response  = await appointmentHttp.updateToDone(appointment.id)
  }
  return (
    <AsyncBoundary status={status} error={errors}>
    <Card title="Appointments" actions={<button type="button" className="btn">Book appointment</button>}>
      {errors && <p className="field__error" role="alert">{errors}</p>}
        <AppointmentList appointments={patientAppointments} canEdit onCancel={handleCancel} onMarkDone={handleMarkDone} />

    </Card>
    </AsyncBoundary>
  );
}
