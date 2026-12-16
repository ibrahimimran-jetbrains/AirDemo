import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { api } from '../api'
import { useApi } from '../useApi'
import { Status } from '../components/Status'

export function FindOwners() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const searched = params.get('lastName')
  const [lastName, setLastName] = useState(searched ?? '')

  const { data: owners, error, loading } = useApi(
    () => (searched === null ? Promise.resolve(null) : api.findOwners(searched)),
    [searched],
  )

  async function onSubmit(e) {
    e.preventDefault()
    const term = lastName.trim()
    const results = await api.findOwners(term).catch(() => null)
    // Like the classic PetClinic: a single match jumps straight to that owner
    if (results?.length === 1) navigate(`/owners/${results[0].id}`)
    else setParams({ lastName: term })
  }

  return (
    <section>
      <h2>Find owners</h2>
      <form className="search" onSubmit={onSubmit}>
        <label htmlFor="lastName">Last name</label>
        <input
          id="lastName"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Leave blank to list all owners"
        />
        <button className="btn" type="submit">
          Find owner
        </button>
      </form>
      <p>
        <Link to="/owners/new" className="btn btn-secondary">
          Add owner
        </Link>
      </p>

      {searched !== null && <Status loading={loading} error={error} />}
      {owners && owners.length === 0 && (
        <p className="status">
          No owners found with last name starting with “{searched}”.
        </p>
      )}
      {owners && owners.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>City</th>
              <th>Telephone</th>
              <th>Pets</th>
            </tr>
          </thead>
          <tbody>
            {owners.map((o) => (
              <tr key={o.id}>
                <td>
                  <Link to={`/owners/${o.id}`}>
                    {o.firstName} {o.lastName}
                  </Link>
                </td>
                <td>{o.address}</td>
                <td>{o.city}</td>
                <td>{o.telephone}</td>
                <td>{o.pets.map((p) => p.name).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
