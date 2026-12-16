import { Link } from 'react-router'

export function Home() {
  return (
    <section className="hero">
      <img src="/favicon.svg" alt="" className="hero-logo" />
      <h1>Welcome to PetClinic</h1>
      <p className="tagline">
        Keep track of pet owners, their pets, visits to the clinic, and the
        veterinarians who care for them.
      </p>
      <div className="actions">
        <Link to="/owners" className="btn">
          Find owners
        </Link>
        <Link to="/vets" className="btn btn-secondary">
          Meet our vets
        </Link>
      </div>
    </section>
  )
}
