import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { api } from '../api'
import { Field } from '../components/Field'
import { Status } from '../components/Status'

const EMPTY = { firstName: '', lastName: '', address: '', city: '', telephone: '' }

const FIELDS = [
  ['firstName', 'First name'],
  ['lastName', 'Last name'],
  ['address', 'Address'],
  ['city', 'City'],
  ['telephone', 'Telephone'],
]

export function OwnerForm() {
  const { ownerId } = useParams()
  const navigate = useNavigate()
  const isNew = !ownerId
  const [form, setForm] = useState(isNew ? EMPTY : null)
  const [errors, setErrors] = useState({})
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    if (isNew) return
    api.getOwner(ownerId).then(
      (o) => setForm(Object.fromEntries(FIELDS.map(([k]) => [k, o[k]]))),
      setLoadError,
    )
  }, [isNew, ownerId])

  if (!form) return <Status loading={!loadError} error={loadError} />

  async function onSubmit(e) {
    e.preventDefault()
    try {
      const saved = isNew
        ? await api.createOwner(form)
        : await api.updateOwner(ownerId, form)
      navigate(`/owners/${saved.id}`)
    } catch (err) {
      setErrors(
        Object.keys(err.fieldErrors ?? {}).length
          ? err.fieldErrors
          : { form: 'Could not save the owner. Please try again.' },
      )
    }
  }

  return (
    <section>
      <h2>{isNew ? 'New owner' : 'Edit owner'}</h2>
      <form className="form" onSubmit={onSubmit} noValidate>
        {FIELDS.map(([name, label]) => (
          <Field
            key={name}
            name={name}
            label={label}
            value={form[name]}
            error={errors[name]}
            onChange={(e) => setForm({ ...form, [name]: e.target.value })}
            inputMode={name === 'telephone' ? 'numeric' : undefined}
          />
        ))}
        {errors.form && <p className="status status-error">{errors.form}</p>}
        <div className="actions">
          <button className="btn" type="submit">
            {isNew ? 'Add owner' : 'Update owner'}
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}
