import { useNavigate, useParams } from 'react-router-dom';
import Card from '../components/ui/Card.jsx';
import PatientForm from '../components/patients/PatientForm.jsx';
import { useEffect, useState } from 'react';
import { ownerHttp } from '../services/OwnerService.jsx';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { fetchSpecies } from '../components/store/speciesSlice.js';
import { fetchPatientById, fetchPatients, insertPatients, updatePatients } from '../components/store/patientSlice.js';
import { fetchAllOwners } from '../components/store/ownerSlice.js';

  const INITIAL_VALUES = {
  name: '',
  speciesId: '',
  ownerId: '',
  breed: '',
  dateOfBirth: '',
  chipNumber: '',
  weightKg: '',
  neutered: false,
  };

export default function PatientEditPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const [values, setValues]=useState(INITIAL_VALUES)
  const [loadStatus, setLoadStatus]=useState('loading')
  const [loadError, setLoadError]=useState(null)
  const [submittting, setSubmitting] = useState(false)
  const [saveError, setSaveError]=useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const species = useSelector(state=>state.species.items)
  const owners = useSelector(state=> state.owners.items)

  useEffect(()=>{
    setLoadStatus('loading'

    )
    const requests = [dispatch(fetchSpecies()).unwrap(), dispatch(fetchAllOwners()).unwrap()]
    if(isEdit) requests.push(dispatch(fetchPatientById(id)).unwrap())

    Promise.all(requests)
      .then(([, , patient])=>{
        setValues(patient ? {...INITIAL_VALUES, ...patient} : INITIAL_VALUES)
        setLoadStatus('succeeded')
      })
      .catch((err)=>{
        setLoadError({kind:'other', message: typeof err ==='string'?err:err.message})
        setLoadStatus('failed')
      })
  }, [dispatch, id, isEdit])

  function handleChange(e){
    const {name, type, value, checked} = e.target
    setValues({...values, [name]: type ==='checkbox'? checked:value})
  }

  async function handleSubmit(e){
    e.preventDefault()
    setSubmitting(true)
    setSaveError('')
    setFieldErrors({})

    const payload = {
      name: values.name,
      speciesId: Number(values.speciesId),
      ownerId: Number(values.ownerId),
      breed: values.breed,
      dateOfBirth: values.dateOfBirth,
      chipNumber: values.chipNumber || undefined,
      weightKg: Number(values.weightKg),
      neutered: values.neutered,
    };

    try{
      if(isEdit){
        dispatch(updatePatients({id, data:payload})).unwrap()
      }
      else{
        dispatch(insertPatients(payload)).unwrap()
      }
      navigate('/patients')
    }
    catch(err){
      setFieldErrors(err.fields ||{})
      setSaveError(err.message || 'Failed to save patient')
    }
    finally{
      setSubmitting(false)
    }
  }

  return (
    <AsyncBoundary status={loadStatus} error={loadError}>
    <Card title={isEdit ? 'Edit patient' : 'New patient'}>
      {saveError && <p className="field__error" role="alert">{saveError}</p>}
      <PatientForm
          values={values}
          fieldErrors={fieldErrors}
          species={species}
          owners={owners}
          submitting={submittting}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/patients')}
      />
    </Card>
    </AsyncBoundary>
  );
}
