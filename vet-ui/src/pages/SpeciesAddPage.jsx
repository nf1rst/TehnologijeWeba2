import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AsyncBoundary from "../components/ui/AsyncBoundary";
import Card from "../components/ui/Card";
import { fetchSpecies, insertSpecies } from "../components/store/speciesSlice";
import SpeciesForm from "../components/species/SpeciesForm";

const INITIAL_VALUES= {name: ''}

export default function SpeciesAddPage(){
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const [values, setValues]=useState(INITIAL_VALUES)
  const [loadError, setLoadError]=useState(null)
  const [saveError, setSaveError]=useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const  {species, status} = useSelector(state=>state.species)

  useEffect(()=>{
    if(status==='idle'){
        dispatch(fetchSpecies()).unwrap()
    }
  })

  function handleChange(e){
    const {name, type, value, checked} = e.target
    setValues({...values, [name]: type ==='checkbox'? checked:value})
  }

  async function handleSubmit(e){
    e.preventDefault()
    setSaveError('')
    setFieldErrors({})

    const payload = {
      name: values.name
    };
    try{
      dispatch(insertSpecies({data:payload}))
      navigate('/species/manage')
    }
    catch(err){
      setFieldErrors(err.fields ||{})
      setSaveError(err.message || 'Failed to save species')
    }
  }

  return (
    <AsyncBoundary status={status} error={loadError}>
      {saveError && <p className="field__error" role="alert">{saveError}</p>}
      <SpeciesForm
          values={values}
          fieldErrors={fieldErrors}
          species={species}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/species/manage')}
      />
    </AsyncBoundary>
  );
}