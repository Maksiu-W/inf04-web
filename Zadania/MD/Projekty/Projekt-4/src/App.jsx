import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

const MIASTA = [...new Set(wydarzenia.map(w => w.miasto))]

function ListaWydarzenPage() {
  const [aktywneMiasto, setAktywneMiasto] = useState(MIASTA)

  function przelaczMiasto(miasto) {
    setAktywneMiasto(aktywne =>
      aktywne.includes(miasto)
        ? aktywne.filter(m => m !== miasto)
        : [...aktywne, miasto]
    )
  }

  const widoczneWydarzenia = wydarzenia.filter(w => aktywneMiasto.includes(w.miasto))

  return (
    <div className="container mt-4">
      <h1>Wydarzenia i koncerty</h1>

      <div className="d-flex flex-wrap gap-3 mb-3">
        {MIASTA.map(m => (
          <div className="form-check form-switch" key={m}>
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id={`miasto-${m}`}
              checked={aktywneMiasto.includes(m)}
              onChange={() => przelaczMiasto(m)}
            />
            <label className="form-check-label" htmlFor={`miasto-${m}`}>
              {m}
            </label>
          </div>
        ))}
      </div>

      {widoczneWydarzenia.length === 0 && (
        <div className="alert alert-secondary">Brak wydarzeń dla wybranych miast...</div>
      )}

      <div className="row g-3">
        {widoczneWydarzenia.map(w => (
          <div key={w.id} className="col-12 col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title h5">{w.nazwa}</h3>
                <p className="text-body-secondary mb-2">
                  {w.miasto} — {w.data}
                </p>
                <Link to={`/wydarzenie/${w.id}`} className="btn btn-outline-primary btn-sm">
                  Szczegóły
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SzczegolyWydarzeniaPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const wydarzenie = wydarzenia.find(w => w.id === Number(id))

  if (!wydarzenie) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">
          Nie znaleziono wydarzenia o numerze {id}...
        </div>
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
          Wstecz
        </button>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <h1>{wydarzenie.nazwa}</h1>
      <p>Miasto: {wydarzenie.miasto}</p>
      <p>Data: {wydarzenie.data}</p>
      <p>Cena: {wydarzenie.cena === 0 ? 'Wstęp wolny' : `${wydarzenie.cena} zł`}</p>
      <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
        Wstecz
      </button>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="container mt-4">
      <h1>404 - PODANA STRONA NIE ISTNIEJE...</h1>
      <Link to="/">Wróć do listy</Link>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListaWydarzenPage />} />
      <Route path="/wydarzenie/:id" element={<SzczegolyWydarzeniaPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
