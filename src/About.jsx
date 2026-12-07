import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">
      <section className="about-card" aria-labelledby="about-title">
        <p className="eyebrow">About the app</p>
        <h1 id="about-title">Weather at a glance</h1>
        <p className="about-copy">
          Explore current weather conditions for major cities across Nepal.
          Temperatures can be viewed in Celsius or Fahrenheit, with key details
          such as humidity, wind speed, and coordinates.
        </p>

        <div className="about-grid" aria-label="Weather app features">
          <article>
            <h2>Live data</h2>
            <p>Current conditions sourced from OpenWeather.</p>
          </article>
          <article>
            <h2>Flexible units</h2>
            <p>Switch instantly between metric and imperial units.</p>
          </article>
          <article>
            <h2>Simple search</h2>
            <p>Choose from a curated list of Nepalese cities.</p>
          </article>
        </div>

        <Link className="about-link" to="/">
          Check the weather
        </Link>
      </section>
    </main>
  );
}