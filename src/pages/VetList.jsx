import { api } from '../api'
import { useApi } from '../useApi'
import { Status } from '../components/Status'

export function VetList() {
  const { data: vets, error, loading } = useApi(() => api.getVets(), [])

  return (
    <section>
      <h2>Veterinarians</h2>
      <Status loading={loading} error={error} />
      {vets && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialties</th>
            </tr>
          </thead>
          <tbody>
            {vets.map((v) => (
              <tr key={v.id}>
                <td>
                  {v.firstName} {v.lastName}
                </td>
                <td>
                  {v.specialties.length === 0 ? (
                    <span className="muted">none</span>
                  ) : (
                    v.specialties.map((s) => (
                      <span key={s.id} className="tag">
                        {s.name}
                      </span>
                    ))
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
