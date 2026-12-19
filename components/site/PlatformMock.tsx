/**
 * A drawing of the client platform's overview screen. It shows the layout
 * only: there are no figures in it, because the product is still being built.
 */
const CHANNELS = [
  { name: 'Search', w: 0.86 },
  { name: 'Social', w: 0.58 },
  { name: 'Marketplace', w: 0.72 },
  { name: 'Video', w: 0.34 },
];

const QUEUE = [
  { name: 'Blog draft', done: true },
  { name: 'Short-form cut 02', done: true },
  { name: 'Landing page copy', done: false },
];

export function PlatformMock({ caption }: { caption?: string }) {
  return (
    <figure className="pm">
      <div className="pm-win" aria-hidden="true">
        <div className="pm-top">
          <i />
          <i />
          <i />
          <span>B&amp;F Platform</span>
        </div>
        <div className="pm-body">
          <div className="pm-side">
            <b>Overview</b>
            <span>Campaigns</span>
            <span>Content</span>
            <span>Approvals</span>
            <span>Reports</span>
          </div>
          <div className="pm-main">
            <div className="pm-card pm-wide">
              <h4>Spend to revenue</h4>
              {CHANNELS.map((c) => (
                <div className="pm-row" key={c.name}>
                  <span>{c.name}</span>
                  <em style={{ '--w': c.w } as React.CSSProperties} />
                  <small>source</small>
                </div>
              ))}
            </div>
            <div className="pm-card">
              <h4>Enquiries</h4>
              <svg viewBox="0 0 200 70" preserveAspectRatio="none">
                <path className="pm-area" d="M0 58 L22 50 L44 54 L66 40 L88 44 L110 30 L132 34 L154 20 L176 24 L200 10 L200 70 L0 70 Z" />
                <path className="pm-stroke" d="M0 58 L22 50 L44 54 L66 40 L88 44 L110 30 L132 34 L154 20 L176 24 L200 10" />
              </svg>
            </div>
            <div className="pm-card">
              <h4>Approvals</h4>
              {QUEUE.map((q) => (
                <div className={`pm-check${q.done ? ' is-done' : ''}`} key={q.name}>
                  <i />
                  <span>{q.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
