import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { api } from '../api'
import { useApi } from '../useApi'
import { Field } from '../components/Field'
import { Status } from '../components/Status'
import { formatDate, today } from '../format'

export function VisitForm() {
  const { ownerId, petId } = useParams()
  const navigate = useNavigate()
  const { data: owner, error, loading } = useApi(
    () => api.getOwner(ownerId),
    [ownerId],
  )
  const [form, setForm] = useState({ date: today(), description: '' })
  const [errors, setErrors] = useState({})

  const pet = owner?.pets.find((p) => String(p.id) === petId)
  if (!owner) return <Status loading={loading} error={error} />
  if (!pet) return <Status error={{ status: 404 }} />

  async function onSubmit(e) {
    e.preventDefault()
    try {
      await api.addVisit(ownerId, petId, form)
      navigate(`/owners/${ownerId}`)
    } catch (err) {
      setErrors(
        Object.keys(err.fieldErrors ?? {}).length
          ? err.fieldErrors
          : { form: 'Could not save the visit. Please try again.' },
      )
    }
  }

  return (
    <section>
      <h2>New visit</h2>
      <table>
        <thead>
          <tr>
            <th>Pet</th>
            <th>Birth date</th>
            <th>Type</th>
            <th>Owner</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{pet.name}</td>
            <td>{formatDate(pet.birthDate)}</td>
            <td>{pet.type.name}</td>
            <td>
              {owner.firstName} {owner.lastName}
            </td>
          </tr>
        </tbody>
      </table>

      <form className="form" onSubmit={onSubmit} noValidate>
        <Field
          name="date"
          label="Date"
          type="date"
          value={form.date}
          error={errors.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <Field
          name="description"
          label="Description"
          value={form.description}
          error={errors.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        {errors.form && <p className="status status-error">{errors.form}</p>}
        <div className="actions">
          <button className="btn" type="submit">
            Add visit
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

      <h3>Previous visits</h3>
      {pet.visits.length === 0 ? (
        <p className="muted">No previous visits.</p>
      ) : (
        <table className="visits">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {pet.visits.map((v) => (
              <tr key={v.id}>
                <td>{formatDate(v.date)}</td>
                <td>{v.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
