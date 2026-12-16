export function Field({ label, name, error, children, ...inputProps }) {
  const id = `field-${name}`
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children ? (
        children(id)
      ) : (
        <input id={id} name={name} {...inputProps} />
      )}
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}
