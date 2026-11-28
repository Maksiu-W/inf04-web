import { useState } from 'react'
import { ksiazkiStartowe } from './ksiazki.js'

const GATUNKI_KSIAZEK = [...new Set(ksiazkiStartowe.map(k => k.gatunek))]

function App() {
  const [ksiazki, setKsiazki] = useState(ksiazkiStartowe)
  const [aktywnyGatunek, setAktywnyGatunek] = useState('wszystkie')

  const widoczneKsiazki =
    aktywnyGatunek === 'wszystkie'
      ? ksiazki
      : ksiazki.filter(k => k.gatunek === aktywnyGatunek)

  function zmienPolubienie(id) {
    setKsiazki(ksiazki.map(k => (k.id === id ? { ...k, ulubiona: !k.ulubiona } : k)))
  }

  return (
    <div className="container mt-4">
      <h1>Katalog biblioteki</h1>

      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          className={`btn btn-outline-primary${aktywnyGatunek === 'wszystkie' ? ' active' : ''}`}
          onClick={() => setAktywnyGatunek('wszystkie')}
        >
          Wszystkie
        </button>
        {GATUNKI_KSIAZEK.map(gatunek => (
          <button
            key={gatunek}
            type="button"
            className={`btn btn-outline-primary${aktywnyGatunek === gatunek ? ' active' : ''}`}
            onClick={() => setAktywnyGatunek(gatunek)}
          >
            {gatunek}
          </button>
        ))}
      </div>

      <p className="text-body-secondary">
        Wyświetlono {widoczneKsiazki.length} z {ksiazki.length} książek
      </p>

      <div className="row g-3">
        {widoczneKsiazki.map(k => (
          <div key={k.id} className="col-12 col-md-4">
            <div className={`card h-100 ${k.dostepna ? 'border-success' : 'border-danger'}`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <h3 className="card-title h5">{k.tytul}</h3>
                  <button
                    type="button"
                    className="btn btn-link p-0 fs-4"
                    onClick={() => zmienPolubienie(k.id)}
                  >
                    {k.ulubiona ? '★' : '☆'}
                  </button>
                </div>
                <p className="text-body-secondary mb-1">{k.autor}</p>
                <span className={`badge text-bg-${k.dostepna ? 'success' : 'danger'}`}>
                  {k.dostepna ? 'Dostępna' : 'Wypożyczona'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
