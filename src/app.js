const express = require('express');
const os = require('node:os');

function createApp() {
  const app = express();

  app.get('/', (_req, res) => {
    const runtime = process.version;
    const host = os.hostname();

    res.status(200).type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#071b2d">
  <title>World — One planet, endless stories</title>
  <style>
    :root {
      color-scheme: dark;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #f3f8f6;
      background: #071b2d;
      font-synthesis: none;
      --muted: #9ab5bd;
      --line: rgba(215, 244, 230, .17);
      --mint: #bcf5c9;
      --blue: #70d7cf;
    }
    * { box-sizing: border-box; }
    body {
      min-width: 320px;
      min-height: 100vh;
      margin: 0;
      background:
        radial-gradient(ellipse at 75% 38%, rgba(32, 120, 115, .24), transparent 34rem),
        radial-gradient(ellipse at 10% 100%, rgba(42, 94, 135, .2), transparent 38rem),
        #071b2d;
    }
    a { color: inherit; }
    .shell { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
    header {
      height: 92px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--line);
    }
    .brand { display: flex; align-items: center; gap: 12px; font-size: 1.05rem; font-weight: 700; letter-spacing: .08em; }
    .brand-mark {
      width: 34px; height: 34px; border: 1px solid rgba(188, 245, 201, .7);
      border-radius: 50%; display: grid; place-items: center; color: var(--mint); font-size: 1.2rem;
    }
    .nav-note { color: var(--muted); font-size: .82rem; letter-spacing: .08em; text-transform: uppercase; }
    main { padding: 82px 0 64px; }
    .hero { display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; gap: 64px; }
    .eyebrow { color: var(--mint); font-size: .76rem; font-weight: 700; letter-spacing: .19em; text-transform: uppercase; }
    h1 { max-width: 620px; margin: 20px 0 22px; font-size: clamp(3.2rem, 7vw, 6.6rem); font-weight: 500; letter-spacing: -.075em; line-height: .96; }
    h1 span { color: var(--mint); }
    .intro { max-width: 470px; color: #b6c8ca; font-size: 1.1rem; line-height: 1.8; }
    .cta-row { display: flex; align-items: center; gap: 20px; margin-top: 34px; }
    .explore {
      padding: 13px 19px; border-radius: 4px; background: var(--mint); color: #0b2a32;
      font-size: .9rem; font-weight: 700; text-decoration: none; transition: transform .2s ease, background .2s ease;
    }
    .explore:hover { transform: translateY(-2px); background: #d7ffe0; }
    .health { color: var(--muted); font-size: .86rem; text-decoration-color: rgba(154, 181, 189, .5); text-underline-offset: 4px; }
    .planet-wrap { display: grid; place-items: center; min-height: 410px; position: relative; }
    .orbit { position: absolute; width: min(100%, 410px); aspect-ratio: 1; border: 1px solid rgba(148, 212, 197, .2); border-radius: 50%; transform: rotate(-24deg) scaleY(.55); }
    .orbit::after { content: ""; position: absolute; width: 10px; height: 10px; border-radius: 50%; background: var(--mint); top: 13%; left: 18%; box-shadow: 0 0 20px var(--mint); }
    .planet {
      width: min(72vw, 320px); aspect-ratio: 1; border-radius: 50%; position: relative; overflow: hidden;
      background:
        radial-gradient(ellipse at 37% 31%, rgba(226, 255, 231, .75), transparent 4%),
        radial-gradient(ellipse at 60% 66%, #4f9d83 0 8%, transparent 9%),
        radial-gradient(ellipse at 42% 53%, #a9d8a7 0 10%, transparent 11%),
        radial-gradient(ellipse at 68% 35%, #c1e3aa 0 7%, transparent 8%),
        radial-gradient(circle at 35% 30%, #9de0c9 0%, #3b958d 28%, #17627b 55%, #092d4b 78%);
      box-shadow: inset -32px -22px 50px rgba(2, 15, 30, .65), inset 12px 8px 38px rgba(209, 255, 222, .25), 0 0 90px rgba(76, 202, 177, .19);
      animation: float 7s ease-in-out infinite;
    }
    .planet::before { content: ""; position: absolute; inset: 5%; border-radius: 50%; background: repeating-linear-gradient(165deg, transparent 0 20px, rgba(210, 250, 223, .09) 21px 22px, transparent 23px 42px); }
    .planet::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: linear-gradient(110deg, transparent 35%, rgba(4, 20, 40, .1) 54%, rgba(2, 13, 30, .78) 100%); }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
    .facts { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 68px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .fact { padding: 22px 24px 22px 0; }
    .fact + .fact { padding-left: 24px; border-left: 1px solid var(--line); }
    .fact-label { display: block; margin-bottom: 9px; color: var(--muted); font-size: .7rem; letter-spacing: .15em; text-transform: uppercase; }
    .fact-value { font-size: .95rem; }
    footer { display: flex; justify-content: space-between; gap: 20px; padding: 28px 0 36px; color: #76939c; font-size: .78rem; }
    @media (max-width: 720px) {
      .shell { width: min(100% - 36px, 560px); }
      header { height: 76px; }
      .nav-note { font-size: .65rem; }
      main { padding-top: 54px; }
      .hero { grid-template-columns: 1fr; gap: 30px; }
      .planet-wrap { min-height: 320px; grid-row: 1; }
      .planet { width: min(62vw, 270px); }
      .orbit { width: min(100%, 340px); }
      h1 { font-size: clamp(3.5rem, 16vw, 5.2rem); }
      .facts { margin-top: 46px; }
      .fact { padding-right: 10px; }
      .fact + .fact { padding-left: 12px; }
      .fact-value { font-size: .8rem; }
    }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <a class="brand" href="/" aria-label="World home"><span class="brand-mark" aria-hidden="true">◎</span> WORLD</a>
      <span class="nav-note">A little space to explore</span>
    </header>
    <main>
      <section class="hero" aria-labelledby="headline">
        <div>
          <div class="eyebrow">Our home, in motion</div>
          <h1 id="headline">One world.<br><span>Endless</span><br>stories.</h1>
          <p class="intro">A small reminder that every great journey begins right here. Take a breath, look around, and find your next point of wonder.</p>
          <div class="cta-row">
            <a class="explore" href="#details">Explore this world <span aria-hidden="true">↗</span></a>
            <a class="health" href="/health">System status</a>
          </div>
        </div>
        <div class="planet-wrap" role="img" aria-label="An illustrated blue-green planet floating in space">
          <div class="orbit"></div><div class="planet"></div>
        </div>
      </section>
      <section class="facts" id="details" aria-label="Application details">
        <div class="fact"><span class="fact-label">A shared home</span><span class="fact-value">One extraordinary planet</span></div>
        <div class="fact"><span class="fact-label">Running on</span><span class="fact-value">${runtime} · Node.js</span></div>
        <div class="fact"><span class="fact-label">Current outpost</span><span class="fact-value">${host}</span></div>
      </section>
    </main>
    <footer><span>Made for curious minds.</span><span>World · Explore gently</span></footer>
  </div>
</body>
</html>`);
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      app: 'world',
      node: process.version,
      hostname: os.hostname(),
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}

module.exports = { createApp };
