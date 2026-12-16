import { Link, useParams } from 'react-router'
import { api } from '../api'
import { useApi } from '../useApi'
import { Status } from '../components/Status'
import { formatDate } from '../format'

export function OwnerDetails() {
  const { ownerId } = useParams()
  const { data: owner, error, loading } = useApi(
    () => api.getOwner(ownerId),
    [ownerId],
  )

  if (!owner) return <Status loading={loading} error={error} />

  return (
    <section>
      <h2>Owner information</h2>
      <dl className="details">
        <dt>Name</dt>
        <dd>
          {owner.firstName} {owner.lastName}
        </dd>
        <dt>Address</dt>
        <dd>{owner.address}</dd>
        <dt>City</dt>
        <dd>{owner.city}</dd>
        <dt>Telephone</dt>
        <dd>{owner.telephone}</dd>
      </dl>
      <div className="actions">
        <Link to={`/owners/${owner.id}/edit`} className="btn">
          Edit owner
        </Link>
        <Link to={`/owners/${owner.id}/pets/new`} className="btn btn-secondary">
          Add new pet
        </Link>
      </div>

      <h2>Pets and visits</h2>
      {owner.pets.length === 0 && <p className="status">No pets yet.</p>}
      {owner.pets.map((pet) => (
        <article key={pet.id} className="card pet">
          <dl className="details">
            <dt>Name</dt>
            <dd>{pet.name}</dd>
            <dt>Birth date</dt>
            <dd>{formatDate(pet.birthDate)}</dd>
            <dt>Type</dt>
            <dd>{pet.type.name}</dd>
          </dl>
          <div>
            <table className="visits">
              <thead>
                <tr>
                  <th>Visit date</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {pet.visits.length === 0 && (
                  <tr>
                    <td colSpan="2" className="muted">
                      No visits yet
                    </td>
                  </tr>
                )}
                {pet.visits.map((v) => (
                  <tr key={v.id}>
                    <td>{formatDate(v.date)}</td>
                    <td>{v.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="actions">
              <Link to={`/owners/${owner.id}/pets/${pet.id}/edit`}>
                Edit pet
              </Link>
              <Link to={`/owners/${owner.id}/pets/${pet.id}/visits/new`}>
                Add visit
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
