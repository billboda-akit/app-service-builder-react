import { useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import { checkHealth } from './health'

const appInfo = {
  app: 'app-service-builder-react',
  version: '1.0.0',
  framework: 'React 19 with Vite 8',
  deploymentMarker: import.meta.env.VITE_DEPLOYMENT_MARKER ?? 'local',
  buildMarker: import.meta.env.VITE_BUILD_MARKER ?? 'local',
}

function Layout({ eyebrow, title, children }) {
  return (
    <main className="sample-sheet">
      <header className="sample-header">
        <Link className="sample-brand" to="/"><img src="/brand/builder.svg" alt="" width="32" height="32" />App Service Builder</Link>
        <nav aria-label="Main navigation">
          <Link to="/about">About</Link>
          <a href="https://react.dev/">React documentation</a>
          <a href="https://builder.appservice.azure.com/docs/">App Service Builder documentation</a>
        </nav>
      </header>
      <div className="sample-content">
      <div className="ecosystem-logo"><img src="/brand/react.png" alt="" width="52" height="52" /><span>React</span></div>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children}
      </div>
    </main>
  )
}

function Home() {
  const [count, setCount] = useState(0)
  const [checking, setChecking] = useState(false)
  const [health, setHealth] = useState('Check the static health file without leaving this page.')

  async function refreshHealth() {
    setChecking(true)
    setHealth('Checking /health.json…')
    try {
      setHealth(await checkHealth())
    } catch {
      setHealth('Static health check failed. Retry, or inspect /health.json and your static host configuration.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <Layout eyebrow="App Service Builder / React" title="React Vite SPA is running">
      <p>
        This sample renders in your browser with React and Vite.
      </p>

      <nav aria-label="Test routes">
        <Link className="button" to="/products/widget-1">
          Open the deep route
        </Link>
        <button className="secondary" type="button" disabled={checking} onClick={refreshHealth}>
          {checking ? 'Checking health…' : 'Check static health'}
        </button>
        <a href="/version.json">View version JSON</a>
      </nav>
      <p className="health-result" role="status">{health}</p>

      <button
        className="counter"
        type="button"
        onClick={() => setCount((current) => current + 1)}
      >
        Interaction count: {count}
      </button>

      <section aria-labelledby="deployment-heading">
        <h2 id="deployment-heading">Deployment details</h2>
        <dl>
          <div>
            <dt>Application</dt>
            <dd>
              {appInfo.app} {appInfo.version}
            </dd>
          </div>
          <div>
            <dt>Framework</dt>
            <dd>{appInfo.framework}</dd>
          </div>
          <div>
            <dt>Deployment</dt>
            <dd>{appInfo.deploymentMarker}</dd>
          </div>
          <div>
            <dt>Build setting</dt>
            <dd>{appInfo.buildMarker}</dd>
          </div>
        </dl>
      </section>
      <details>
        <summary>Customize this sample</summary>
        <p>In your fork, edit the home page in <code>src/App.jsx</code> and the styles in
          <code> public/brand/family.v1.css</code>. Commit your changes and deploy your fork through your Builder App.</p>
      </details>
      <details>
        <summary>Logo sources &amp; notices</summary>
        <p>Unmodified <a href="https://react.dev/">React artwork</a> identifies this framework.
          React is a trademark of Meta Platforms, Inc. App Service Builder uses its
          supplied official mark. No endorsement implied.</p>
      </details>
    </Layout>
  )
}

function Product() {
  return (
    <Layout eyebrow="Client-side deep-link test" title="Widget 1">
      <p>
        This React Router route proves that navigation and direct requests to a
        nested SPA path work when the host serves the SPA shell.
      </p>
      <nav>
        <Link className="button" to="/">
          Return home
        </Link>
      </nav>
    </Layout>
  )
}

function About() {
  return (
    <Layout eyebrow="About / Our company" title="Northstar Lantern Works">
      <p>
        Northstar Lantern Works is a fictional outdoor technology company
        founded in 2018 in Portland, Oregon. We design durable, solar-powered
        lighting for campsites, coastal trails, and remote community projects.
      </p>

      <section className="company-facts" aria-label="Company facts">
        <article>
          <h2>Our mission</h2>
          <p>Make dependable, low-impact light accessible wherever people gather outdoors.</p>
        </article>
        <article>
          <h2>What we make</h2>
          <p>Modular lanterns, weatherproof trail beacons, and rechargeable campsite hubs.</p>
        </article>
        <article>
          <h2>People</h2>
          <p>More than 80 designers, engineers, and field guides across Portland and Bend.</p>
        </article>
      </section>

      <p>
        Every Northstar product is assembled in our fictional Harbor Workshop
        and backed by a ten-year repair promise.
      </p>
      <nav>
        <Link className="button" to="/">
          Return home
        </Link>
      </nav>
    </Layout>
  )
}

function NotFound() {
  return (
    <Layout eyebrow="Client-side 404" title="Page not found">
      <p>
        The static host returned the SPA shell, and React Router handled this
        unknown route.
      </p>
      <nav>
        <Link className="button" to="/">
          Return home
        </Link>
      </nav>
    </Layout>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/widget-1" element={<Product />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
