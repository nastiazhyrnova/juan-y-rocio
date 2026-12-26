import anillos from './assets/anillos.webp'
import cornerBottomLeft from './assets/corner-bottom-left.webp'
import cornerBottomRight from './assets/corner-bottom-right.webp'
import cornerTopLeft from './assets/corner-top-left.webp'
import cornerTopRight from './assets/corner-top-right.webp'
import hacienda from './assets/hacienda.webp'
import iglesia from './assets/iglesia.webp'
import jardin from './assets/jardin.webp'
import { wedding } from './content'
import './App.css'

const corners = [
  { id: 'top-left', src: cornerTopLeft },
  { id: 'top-right', src: cornerTopRight },
  { id: 'bottom-left', src: cornerBottomLeft },
  { id: 'bottom-right', src: cornerBottomRight },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

function App() {
  const { names, weekday, date, isoDate, ceremony, celebration, form, directions, bus } = wedding
  const venues = [
    { ...ceremony, image: iglesia },
    { ...celebration, image: hacienda },
  ]

  return (
    <>
      <div aria-hidden="true">
        {corners.map(({ id, src }) => (
          <img key={id} className={`corner corner--${id}`} src={src} alt="" />
        ))}
      </div>

      <main>
        <img className="hero-photo" src={jardin} width="1462" height="1076" alt="" />
        <header className="hero">
          <h1>{names}</h1>
          <img className="rings" src={anillos} width="420" height="270" alt="" />
          <time dateTime={isoDate}>
            {weekday}
            <br />
            {date}
          </time>
        </header>

        <div className="venues">
          {venues.map(({ place, time, map, image }) => (
            <section key={place} className="venue">
              <img src={image} width="1080" height="1440" loading="lazy" alt="" />
              <div className="venue__text">
                <p className="venue__time">{time}</p>
                <h2>{place}</h2>
                <a className="text-link" href={map} {...external}>
                  Ver en el mapa
                </a>
              </div>
            </section>
          ))}
        </div>

        <section className="rsvp">
          <h2>{form.title}</h2>
          <a className="button" href={form.url} {...external}>
            {form.button}
          </a>
        </section>

        <section className="directions">
          <h2>{directions.title}</h2>
          <div className="route">
            <svg viewBox="0 0 400 336" preserveAspectRatio="none" aria-hidden="true">
              <path d="M112 56C112 124 288 100 288 168S112 212 112 280" />
            </svg>
            <ul>
              {directions.stops.map(({ id, label, map }) => (
                <li key={id} className="stop">
                  <a href={map} {...external}>
                    <strong>{label}</strong>
                    <span>Ver mapa</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="buses">
          <h2>{bus.title}</h2>
          {bus.buses.length > 0 ? (
            <ul>
              {bus.buses.map(({ time, from, to }) => (
                <li key={`${time}-${from}-${to}`} className="bus">
                  <time>{time}</time>
                  <p>
                    <b>{from}</b>
                    <br />a {to}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p>{bus.pending}</p>
          )}
          <a className="text-link" href={bus.map} {...external}>
            Ver la parada
          </a>
        </section>
      </main>
    </>
  )
}

export default App
