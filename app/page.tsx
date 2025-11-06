export default function Page() {
  return (
    <main style={{
      minHeight: '100svh',
      display: 'grid',
      placeItems: 'center',
      padding: '2rem'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 id="hero-title">Welcome to Playwright Starter</h1>
        <p>Next.js 14 app with Playwright e2e tests.</p>
        <a href="https://playwright.dev" target="_blank" rel="noreferrer">Learn Playwright</a>
      </div>
    </main>
  );
}
