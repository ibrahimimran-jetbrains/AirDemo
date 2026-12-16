export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message ?? `Request failed (${status})`)
    this.status = status
    this.fieldErrors = body?.errors ?? {}
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}

export const api = {
  findOwners: (lastName) =>
    request(`/owners?lastName=${encodeURIComponent(lastName)}`),
  getOwner: (id) => request(`/owners/${id}`),
  createOwner: (owner) => request('/owners', { method: 'POST', body: owner }),
  updateOwner: (id, owner) =>
    request(`/owners/${id}`, { method: 'PUT', body: owner }),
  getPetTypes: () => request('/pettypes'),
  addPet: (ownerId, pet) =>
    request(`/owners/${ownerId}/pets`, { method: 'POST', body: pet }),
  updatePet: (ownerId, petId, pet) =>
    request(`/owners/${ownerId}/pets/${petId}`, { method: 'PUT', body: pet }),
  addVisit: (ownerId, petId, visit) =>
    request(`/owners/${ownerId}/pets/${petId}/visits`, {
      method: 'POST',
      body: visit,
    }),
  getVets: () => request('/vets'),
}
