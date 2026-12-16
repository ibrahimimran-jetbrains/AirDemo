import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { api } from '../api'
import { Field } from '../components/Field'
import { Status } from '../components/Status'
import { today } from '../format'

export function PetForm() {
  const { ownerId, petId } = useParams()
  const navigate = useNavigate()
  const isNew = !petId
  const [owner, setOwner] = useState(null)
  const [types, setTypes] = useState([])
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    Promise.all([api.getOwner(ownerId), api.getPetTypes()]).then(
      ([o, t]) => {
        const pet = o.pets.find((p) => String(p.id) === petId)
        if (!isNew && !pet) {
          setLoadError({ status: 404 })
          return
        }
        setOwner(o)
        setTypes(t)
        setForm(
          pet
            ? { name: pet.name, birthDate: pet.birthDate, typeId: pet.type.id }
            : { name: '', birthDate: '', typeId: t[0]?.id ?? '' },
        )
      },
      setLoadError,
    )
  }, [ownerId, petId, isNew])

  if (!form) return <Status loading={!loadError} error={loadError} />

  async function onSubmit(e) {
    e.preventDefault()
    const body = {
      name: form.name,
      birthDate: form.birthDate || null,
      type: { id: Number(form.typeId) },
    }
    try {
      if (isNew) await api.addPet(ownerId, body)
      else await api.updatePet(ownerId, petId, body)
      navigate(`/owners/${ownerId}`)
    } catch (err) {
      setErrors(
        Object.keys(err.fieldErrors ?? {}).length
          ? err.fieldErrors
          : { form: 'Could not save the pet. Please try again.' },
      )
    }
  }

  return (
    <section>
      <h2>{isNew ? 'New pet' : 'Edit pet'}</h2>
      <p className="muted">
        Owner: {owner.firstName} {owner.lastName}
      </p>
      <form className="form" onSubmit={onSubmit} noValidate>
        <Field
          name="name"
          label="Name"
          value={form.name}
          error={errors.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Field
          name="birthDate"
          label="Birth date"
          type="date"
          max={today()}
          value={form.birthDate}
          error={errors.birthDate}
          onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
        />
        <Field name="type" label="Type" error={errors.type}>
          {(id) => (
            <select
              id={id}
              value={form.typeId}
              onChange={(e) => setForm({ ...form, typeId: e.target.value })}
            >
              {types.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          )}
        </Field>
        {errors.form && <p className="status status-error">{errors.form}</p>}
        <div className="actions">
          <button className="btn" type="submit">
            {isNew ? 'Add pet' : 'Update pet'}
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => navigate(`/owners/${ownerId}`)}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}
