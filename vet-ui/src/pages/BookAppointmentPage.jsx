import AppointmentForm from "../components/appointments/AppointmentForm";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchPatients } from "../components/store/patientSlice";
import { useNavigate } from "react-router-dom";
import AsyncBoundary from "../components/ui/AsyncBoundary";
import { insertAppointment } from "../components/store/appointmentSlice";
import Card from "../components/ui/Card.jsx"

const INITIAL_VALUES = {patientId:'', date: '', time: '', reason:'', price: ''}

export default function BookAppointmentPage(){

    const dispatch = useDispatch();
    const navigate=useNavigate();
    const {items: patients, status: patientStatus, error}= useSelector((state)=>state.patients)

    const [values, setValues]= useState(INITIAL_VALUES)
    const [submitting, setSubmitting]= useState(false)
    const [saveError, setSaveError]=useState('')
    const [fieldErrors, setFieldErrors]=useState({})
    
    useEffect(()=>{
        if(patientStatus==='idle'){
            dispatch(fetchPatients())
        }
    }, [dispatch, patientStatus])

    function handleChange(e) {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
    }

    async function handleSubmit(e){
        e.preventDefault()
        setSaveError('')
        setFieldErrors({})

        const selectedDateFormat = new Date(values.time ? `${values.date}T${values.time}` : `${values.date}T00:00`)
        const now = new Date()
        
        if(Number.isNaN(selectedDateFormat.getTime()) ||selectedDateFormat<=now){
            setFieldErrors({date:'The appointment cannot be booked in the past, please try again'})
            return
        }

        setSubmitting(true)

        const payload = {
            patientId: Number(values.patientId),
            date: values.date,
            time: values.time,
            reason: values.reason,
        };

        try{
            await dispatch(insertAppointment(payload)).unwrap();
            navigate(`/patients/${payload.patientId}`)
        }
        catch(err){
            setFieldErrors(err.fields || {})
            setSaveError(err.message ||'Could not book the appointment')
        }
        finally{
            setSubmitting(false)
        }
    }

    return (
        <Card title="Book appointment">
        {saveError && <p className="field__error" role="alert">{saveError}</p>}
        <AsyncBoundary
            status={patientStatus === 'idle' ? 'loading' : patientStatus}
            error={error}
            isEmpty={patients.length === 0}
            emptyTitle="No patients available"
            emptyHint="Add a patient before booking an appointment."
        >
            <AppointmentForm
            values={values}
            fieldErrors={fieldErrors}
            patients={patients}
            submitting={submitting}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/patients')}
            />
        </AsyncBoundary>
        </Card>
    );
}