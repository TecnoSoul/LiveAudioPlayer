export const styles = `
:host {
  --lap-accent: #4c365a;
  --lap-bg: #fff;
  --lap-thumb-bg: #f0f0f5;
  --lap-text: #1a1a1a;
  --lap-muted: #666680;
  --lap-live: var(--lap-accent);
  --lap-radius: 12px;
  display: block;
  color: var(--lap-text);
  font-family: inherit;
}
:host([hidden]) { display: none; }
:host([theme="dark"]) {
  --lap-bg: #1e1e35;
  --lap-thumb-bg: #16162a;
  --lap-text: #fff;
  --lap-muted: #a0a0c0;
  --lap-live: var(--lap-text);
}
*, *::before, *::after { box-sizing: border-box; }
.player {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: var(--lap-radius);
  background: var(--lap-bg);
}
.thumb {
  flex: none;
  width: 64px;
  height: 64px;
  overflow: hidden;
  border-radius: 8px;
  background: var(--lap-thumb-bg);
}
img { display: block; width: 100%; height: 100%; object-fit: cover; }
.thumb[hidden] { display: none; }
.info { flex: 1; min-width: 0; line-height: 1.4; }
.name, .track { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.name { font-size: 15px; font-weight: 600; }
.status { font-size: 12px; color: var(--lap-muted); }
.status.live { font-weight: 600; color: var(--lap-live); }
.track { font-size: 12px; }
.track:empty { display: none; }
button {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--lap-accent);
  color: #fff;
  cursor: pointer;
}
button:hover { filter: brightness(1.15); }
button:focus-visible { outline: 2px solid var(--lap-text); outline-offset: 2px; }
svg { width: 24px; height: 24px; fill: currentColor; }
.spinner {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 3s; } }
`
