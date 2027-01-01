import { BuildTimeSlots } from '../../helper/BuiltTimeSlots.jsx';
import FormField from '../ui/FormField.jsx';

export default function AppointmentForm({ values = {}, fieldErrors = [], patients=[], submitting = false, onChange, onSubmit, onCancel }) {
  const patientsOptions = patients.map((s)=>({value: s.id, label :s.name}))
  
const timeOptions = BuildTimeSlots().map((slot) => ({ value: slot, label: slot }));

  function calculatePrice() {
    const estimate = Math.floor(Math.random() * 96) + 5;
    onChange({ target: { name: 'price', value: estimate, type: 'number' } });
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <FormField label="Patient" name="patientId" value={values.patientId ?? ''} onChange={onChange} error={fieldErrors.patientId} options={patientsOptions} />
      <FormField label="Date" name="date" type="date" value={values.date ?? ''} onChange={onChange} error={fieldErrors.date}/>
      <FormField label="Time" name="time" type="time" min="08:00" max="20:00" step="1800" value={values.time ?? ''} onChange={onChange} error={fieldErrors.time} options={timeOptions}/>
      <FormField label="Reason" name="reason" value={values.reason ?? ''} onChange={onChange} error={fieldErrors.reason} />
      <FormField label="Price estimation (EUR)" name="price" type="number" hint="Press 'Calculate price' for an estimate" value={values.price ?? ''} onChange={onChange} error={fieldErrors.price} />

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn--ghost" onClick={calculatePrice}>Calculate price</button>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save appointment'}
        </button>
      </div>
    </form>
  );
}
