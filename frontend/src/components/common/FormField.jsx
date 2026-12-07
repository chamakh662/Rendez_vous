
function FormField({ label, id, ...inputProps }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {inputProps.required && (
          <span className="required-mark"> *</span>
        )}
      </label>

      <input
        id={id}
        className="form-field-input"
        {...inputProps}
      />
    </div>
  );
}

export default FormField;
