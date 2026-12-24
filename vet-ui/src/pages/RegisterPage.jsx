import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import FormField from "../components/ui/FormField";
import { registrationHttp } from "../services/RegistrationService";
import { useNavigate } from "react-router-dom";
import {useDispatch, useSelector} from "react-redux"

export default function RegisterPage(){
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const {status, error}=useSelector((state)=>state.auth)
    const submitting =status==='loading'
    const [errors, setErrors]=useState({})

    useEffect(()=>{
        dispatch(clearError())
    }, [dispatch]) 

    async function handleSubmit(e){
        e.preventDefault();
        setErrors({})

        const formData = new FormData(e.currentTarget);
        const name = formData.get('name')?.trim()
        const email = formData.get('email')?.trim()
        const password = formData.get('password').trim()
        const confirmPassword = formData.get('confirmPassword')?.trim()

        const nextErrors={};
        if(!name) nextErrors.name='Name is required'
        if(!email) nextErrors.email='Email is required'
        if(!password) nextErrors.password = 'Password is required'
        if(password!==confirmPassword)nextErrors.confirmPassword='Confirming the password is required'
     
        if(Object.keys(nextErrors).length>0){
            setErrors(nextErrors)
            return
        }

        try{
            await dispatch(register({name, email, password})).unwrap()
            navigate("/login")
        }
        catch{
        }
    }

    return( 
        <div className="narrow">
            <Card title="Registration">
        <form className="form" onSubmit={handleSubmit}>
            {serverError && <p className="field__error" role="alert">{serverError}</p>}
          <FormField label="Name" type="text" name="name"/>
          <FormField label="Email" type="text" name="email"/>
          <FormField label="Password" type="password" name="password"/>
          <FormField label="Confirm Password" type="password" name="confirmPassword"/>
        <div className="form__actions auth">
            <button type="submit" disabled={submitting} className="btn auth">{submitting? 'Registering...': 'Register'}</button>
            <p className="have-account">Already have an account? <a href="/login">Login here</a></p>
          </div>
        </form>
    </Card>
        </div>
    );
}