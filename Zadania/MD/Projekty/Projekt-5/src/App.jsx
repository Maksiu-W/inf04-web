import { useState, useRef } from 'react'
import { zdjeciaStartowe } from './zdjecia.js'

const NAZWY_KATEGORII = { 1: 'Kwiaty', 2: 'Zwierzęta', 3: 'Samochody' }
const CYFRY_KATEGORII = [1, 2, 3]

function App() {
  const [zdjecia, setZdjecia] = useState(zdjeciaStartowe)
  const [aktywneKategorie, setAktywneKategorie] = useState(CYFRY_KATEGORII)
  const altRef = useRef(null)
  const filenameRef = useRef(null)
  const categoryRef = useRef(null)

  function przelaczKategorie(kategoria) {
    setAktywneKategorie(aktywne =>
      aktywne.includes(kategoria)
        ? aktywne.filter(k => k !== kategoria)
        : [...aktywne, kategoria]
    )
  }

  function pobierz(id) {
    setZdjecia(zdjecia.map(z => (z.id === id ? { ...z, downloads: z.downloads + 1 } : z)))
  }

  function dodajZdjecie(event) {
    event.preventDefault()
    const noweId = Math.max(...zdjecia.map(z => z.id)) + 1
    setZdjecia([
      ...zdjecia,
      {
        id: noweId,
        alt: altRef.current.value,
        filename: filenameRef.current.value,
        category: Number(categoryRef.current.value),
        downloads: 0,
      },
    ])
    event.target.reset()
  }

  const widoczneZdjecia = zdjecia.filter(z => aktywneKategorie.includes(z.category))

  return (
    <div className="container mt-4">
      <h1>Kategorie zdjęć</h1>

      <p className='text-secondary'>Wybierz kategorie, które cię interesują:</p>

      <div className="d-flex flex-wrap gap-3 mb-3">
        {CYFRY_KATEGORII.map(k => (
          <div className="form-check form-switch" key={k}>
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id={`kategoria-${k}`}
              checked={aktywneKategorie.includes(k)}
              onChange={() => przelaczKategorie(k)}
            />
            <label className="form-check-label" htmlFor={`kategoria-${k}`}>
              {NAZWY_KATEGORII[k]}
            </label>
          </div>
        ))}
      </div>

      <div className="row g-3">
        {widoczneZdjecia.length === 0 && <div className='alert alert-danger'><h1 className='text-danger'>Brak zdjęć do wyświetlenia...</h1><p className='text-secondary'>Żadna kategoria nie została wybrana, bądź baza zdjęć jest pusta!</p><p className='text-secondary'>Spróbuj dodać nowe zdjęcie lub odświeżyć stronę.</p></div>}
        {widoczneZdjecia.map(z => (
          <div key={z.id} className="col-12 col-sm-6 col-md-4">
            <img src={z.filename} alt={z.alt} className="img-fluid rounded" />
            <h2 className='mt-2'>{z.alt}</h2>
            <h4 className="h6 mt-2">Pobrań: {z.downloads}</h4>
            <button type="button" className="btn btn-success btn-sm" onClick={() => pobierz(z.id)}>
              Pobierz
            </button>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      <h2 className="h4">Dodaj zdjęcie</h2>
       <p className='text-secondary'>Uzupełnij dane, by dodać swoje zdjęcie do galerii:</p>
      <form onSubmit={dodajZdjecie} className="row g-3">
        <div className="col-md-6">
          <label htmlFor="alt" className="form-label">Opis zdjęcia <span className='text-secondary'>(alt)</span>:</label>
          <input id="alt" ref={altRef} className="form-control" required />
        </div>
        <div className="col-md-6">
          <label htmlFor="kategoria" className="form-label">Kategoria:</label>
          <select id="kategoria" ref={categoryRef} className="form-select" defaultValue="1">
            <option value="1">Kwiaty</option>
            <option value="2">Zwierzęta</option>
            <option value="3">Samochody</option>
          </select>
        </div>
        <div className="col-12">
          <label htmlFor="filename" className="form-label">Adres URL zdjęcia:</label>
          <input id="filename" ref={filenameRef} className="form-control" placeholder="https://…" required />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary m-3">Zapisz</button>
        </div>
      </form>
    </div>
  )
}

export default App
