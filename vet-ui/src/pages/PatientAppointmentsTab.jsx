import Card from '../components/ui/Card.jsx';
import AppointmentList from '../components/appointments/AppointmentList.jsx';
import { useEffect, useState } from 'react';
import { appointmentHttp } from '../services/AppointmentsService.jsx';
import { Link, NavLink, useParams } from 'react-router-dom';
import { patientHttp } from '../services/patientService.jsx';

export default function PatientAppointmentsTab() {

  const [patientAppointments, setPatientAppointments]=useState([])
  const [fetching, setFetching]=useState(false)
  const [errors, setErrors]=useState('')
  const [serverError, setServerError]=useState('')
  const {id}= useParams(); //https://stackoverflow.com/questions/57444203/get-id-from-url-in-react-js

  useEffect(()=>{
    async function loadAppointments(){
      try{
        setFetching(true)
        setErrors('')

        const res = await patientHttp.getAppointmentsByPatientId(id)
        setPatientAppointments(res)
      }
      catch(err){
        setErrors(err.response?.data?.message);
      }
      finally{
        setFetching(false)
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
    <Card title="Appointments" actions={<button type="button" className="btn">Book appointment</button>}>
      {errors && <p className="field__error" role="alert">{errors}</p>}
      {fetching ? (
        <p>Loading appointments...</p>
      ) : (
        <AppointmentList appointments={patientAppointments} canEdit onCancel={handleCancel} onMarkDone={handleMarkDone} />
      )}
    </Card>
  );
}
