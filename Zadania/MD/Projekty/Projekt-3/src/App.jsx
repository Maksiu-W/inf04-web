import { useEffect, useState } from 'react'

function App() {
  const [rowery, setRowery] = useState([])
  const [ladowanie, setLadowanie] = useState(true)
  const [blad, setBlad] = useState(null)
  const [szukaj, setSzukaj] = useState('')

  useEffect(() => {
    async function wczytaj() {
      try {
        const odpowiedz = await fetch('/rowery.json')
        const dane = await odpowiedz.json()
        setRowery(dane)
      } catch (e) {
        setBlad(e.message)
      } finally {
        setLadowanie(false)
      }
    }

    wczytaj()
  }, [])

  const widoczne = rowery.filter(r =>
    r.model.toLowerCase().includes(szukaj.toLowerCase())
  )

  function usun(id) {
    setRowery(rowery.filter(r => r.id !== id))
  }

  if (ladowanie) {
    return (
      <div className="container mt-4">
        <div className="spinner-border" role="status" />
        <span className="ms-2">Ładowanie danych...</span>
      </div>
    )
  }

  if (blad) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{blad}</div>
      </div>
    )
  }

  if (rowery.length === 0) {
    return (
      <div className="container mt-4">
        <div className="alert alert-secondary">Brak rowerów do wyświetlenia...</div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <h1>Wypożyczalnia rowerów</h1>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Szukaj po modelu..."
        value={szukaj}
        onChange={event => setSzukaj(event.target.value)}
      />

      {widoczne.length === 0 && (
        <div className="alert alert-secondary">Brak wyników...</div>
      )}

      <div className="row g-3">
        {widoczne.map(r => (
          <div key={r.id} className="col-12 col-md-6">
            <div className={`card h-100${r.dostepny ? '' : ' opacity-50'}`}>
              <div className="card-body">
                <h3 className="card-title h5">{r.model}</h3>
                <span className="badge text-bg-secondary mb-3">{r.typ}</span>
                <div>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => usun(r.id)}>
                    Usuń
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
