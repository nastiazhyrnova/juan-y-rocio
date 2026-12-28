import { Fragment } from 'react'
import anillos from './assets/anillos.webp'
import cornerBottomLeft from './assets/corner-bottom-left.webp'
import cornerBottomRight from './assets/corner-bottom-right.webp'
import cornerTopLeft from './assets/corner-top-left.webp'
import cornerTopRight from './assets/corner-top-right.webp'
import hacienda from './assets/hacienda.webp'
import iglesia from './assets/iglesia.webp'
import pareja from './assets/pareja.webp'
import { wedding } from './content'
import { Countdown } from './Countdown'
import './App.css'

/* Same engine as Safari, but with a different bottom bar */
const isChromeOnIphone = /CriOS/.test(navigator.userAgent)

const corners = {
  top: [
    { id: 'top-left', src: cornerTopLeft },
    { id: 'top-right', src: cornerTopRight },
  ],
  bottom: [
    { id: 'bottom-left', src: cornerBottomLeft },
    { id: 'bottom-right', src: cornerBottomRight },
  ],
}

const external = { target: '_blank', rel: 'noopener noreferrer' }

/** Olive sprig between two fine lines */
function Separator() {
  return (
    <div className="separator" aria-hidden="true">
      <svg viewBox="0 0 260 36">
        <path className="separator__line" d="M4 18H82M178 18H256M94 18Q130 22 166 18" />
        <path
          className="separator__leaf"
          d="M94 18C102 11 112 12 118 19C109 24 100 23 94 18ZM166 18C158 11 148 12 142 19C151 24 160 23 166 18ZM121 18C111 15 108 8 109 2C118 4 123 10 121 18ZM139 18C149 15 152 8 151 2C142 4 137 10 139 18ZM123 21C117 23 112 28 112 33C120 33 125 28 123 21ZM137 21C143 23 148 28 148 33C140 33 135 28 137 21Z"
        />
        <circle className="separator__berry" cx="130" cy="19" r="4" />
        <circle className="separator__berry" cx="130" cy="8" r="2.6" />
        <circle className="separator__berry" cx="82" cy="18" r="1.8" />
        <circle className="separator__berry" cx="178" cy="18" r="1.8" />
      </svg>
    </div>
  )
}

function App() {
  const { names, weekday, date, isoDate, city, ceremony, celebration, form, directions, bus, hotels } = wedding
  const venues = [
    { ...ceremony, image: iglesia },
    { ...celebration, image: hacienda },
  ]

  return (
    <>
      <div className={isChromeOnIphone ? 'corners corners--visible-screen' : 'corners'} aria-hidden="true">
        {Object.entries(corners).map(([edge, images]) => (
          <div key={edge} className={`corners__${edge}`}>
            {images.map(({ id, src }) => (
              <img key={id} className={`corner corner--${id}`} src={src} alt="" />
            ))}
          </div>
        ))}
      </div>

      <main>
        <header className="hero">
          <img className="hero-photo" src={pareja} width="1024" height="1536" alt="" />
          <div className="hero__text">
            <h1>{names}</h1>
            <img className="rings" src={anillos} width="540" height="240" alt="" />
            <time dateTime={isoDate}>
              {weekday} {date}
            </time>
            <p className="city">{city}</p>
            {/* +01:00 is winter time in Spain */}
            <Countdown to={`${isoDate}T${ceremony.time}:00+01:00`} />
          </div>
        </header>

        {venues.map(({ place, time, image }) => (
          <Fragment key={place}>
            <Separator />
            <section className="venue">
              <img src={image} width="1080" height="1440" loading="lazy" alt="" />
              <div className="venue__text">
                <p className="venue__time">{time}</p>
                <h2>{place}</h2>
              </div>
            </section>
          </Fragment>
        ))}

        <Separator />
        <section className="directions">
          <h2>{directions.title}</h2>
          <div className="route">
            <svg viewBox="0 0 400 408" preserveAspectRatio="none" aria-hidden="true">
              <path d="M56 68C56 172 344 100 344 204S56 236 56 340" />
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

        <Separator />
        <section className="rsvp">
          <h2>{form.title}</h2>
          <a className="button" href={form.url} {...external}>
            {form.button}
          </a>
        </section>

        <Separator />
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

        <Separator />
        <section className="hotels">
          <h2>{hotels.title}</h2>
          {hotels.list.length > 0 ? (
            <ul>
              {hotels.list.map(({ name, url }) => (
                <li key={url}>
                  <a className="text-link" href={url} {...external}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>{hotels.pending}</p>
          )}
        </section>
      </main>
    </>
  )
}

export default App
