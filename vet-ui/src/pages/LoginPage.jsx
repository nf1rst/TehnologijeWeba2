import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Card from '../components/ui/Card.jsx';
import FormField from '../components/ui/FormField.jsx';
import { login } from '../components/store/authSlice.js';

export default function LoginPage() {

    const navigate = useNavigate()
    const location = useLocation()
    const dispatch = useDispatch()

    const{status,error}=useSelector((state)=>state.auth)
    const submitting = status=='loading'

    const [errors, setErrors]=useState({})

  async function handleLogin(e){
    e.preventDefault();
    setErrors({})

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')?.trim()
    const password = formData.get('password')?.trim()

    const nextErrors={}
    if(!email) nextErrors.email= 'Email is mandatory'
    if(!password) nextErrors.password = 'Password is mandatory'
    if(Object.keys(nextErrors).length>0){
      setErrors(nextErrors)
      return
    }

    try{
      await dispatch(login({email, password})).unwrap();
      navigate(location.state?.from?.pathname ?? '/patients'); 
    }
    catch{
    }
  }
  return (
    <div className="narrow">
      <Card title="Log in">
        <form className="form" noValidate onSubmit={handleLogin}>
          <FormField label="Email" type="email" name="email" error={errors.email} />
          <FormField label="Password" type="password" name="password" error={errors.password} />
          {error && <p className="field__error" role="alert">{error}</p>}

          <div className="form__actions auth">
            <button type="submit" disabled={submitting} className="btn auth">
              {submitting ? 'Logging in…' : 'Login'}
            </button>
            <p className="have-account">Don't have an account? <Link to="/register">Register here</Link></p>
          </div>
        </form>
      </Card>
    </div>
  );
}
