/**
 * A drawing of advertising copy going through review: each claim is kept,
 * sent back for evidence, or removed. It illustrates the idea only and shows
 * no real advertisement.
 */
const CLAIMS = [
  { text: 'Claim with a cited source', status: 'Kept', tone: 'ok' },
  { text: 'Superlative with no basis', status: 'Removed', tone: 'cut' },
  { text: 'Result stated as a range', status: 'Kept', tone: 'ok' },
  { text: 'Outcome promised to everyone', status: 'Removed', tone: 'cut' },
  { text: 'Figure without a comparison', status: 'Needs evidence', tone: 'wait' },
] as const;

export function ClaimReview({ caption }: { caption?: string }) {
  return (
    <figure className="cr">
      <div className="cr-stage" aria-hidden="true">
        <div className="cr-card">
          <div className="cr-top">
            <i />
            <i />
            <i />
            <span>Copy review</span>
          </div>
          <ul>
            {CLAIMS.map((c) => (
              <li key={c.text} className={`is-${c.tone}`}>
                <span className="cr-mark" />
                <span className="cr-text">{c.text}</span>
                <span className="cr-chip">{c.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cr-compare">
          <b>Compared with the clinic next door</b>
          <div>
            <span>Ours</span>
            <em style={{ '--w': 0.78 } as React.CSSProperties} />
          </div>
          <div>
            <span>Theirs</span>
            <em style={{ '--w': 0.64 } as React.CSSProperties} />
          </div>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
