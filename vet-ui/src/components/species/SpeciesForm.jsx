import FormField from '../ui/FormField.jsx';

export default function SpeciesForm({ values = {}, fieldErrors = [], species=[], submitting = false, onChange, onSubmit, onCancel }) {
  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <FormField label="Species" name="name" value={values.name ?? ''} onChange={onChange} error={fieldErrors.name}/>

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save species'}
        </button>
      </div>
    </form>
  );
}
