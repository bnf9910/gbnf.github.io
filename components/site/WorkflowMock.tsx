/**
 * A drawing of a workflow tool built to order: work moves through the
 * client's own stages, and each card shows who holds it. Layout only; it
 * shows no real records.
 */
const COLUMNS = [
  {
    name: 'Request',
    cards: [
      { title: 'New enquiry', who: 'Front desk' },
      { title: 'Campaign brief', who: 'Marketing' },
    ],
  },
  {
    name: 'Review',
    cards: [
      { title: 'Copy check', who: 'Reviewer', flag: 'Waiting' },
      { title: 'Budget change', who: 'Owner', flag: 'Waiting' },
      { title: 'Booking follow-up', who: 'Front desk' },
    ],
  },
  {
    name: 'Done',
    cards: [
      { title: 'Weekly report', who: 'Auto', done: true },
      { title: 'Landing page', who: 'Marketing', done: true },
    ],
  },
] as const;

export function WorkflowMock({ caption }: { caption?: string }) {
  return (
    <figure className="wf">
      <div className="wf-win" aria-hidden="true">
        <div className="pm-top">
          <i />
          <i />
          <i />
          <span>Your workflow</span>
        </div>
        <div className="wf-cols">
          {COLUMNS.map((col) => (
            <div key={col.name} className="wf-col">
              <b>{col.name}</b>
              {col.cards.map((card) => (
                <div key={card.title} className={`wf-card${'done' in card && card.done ? ' is-done' : ''}`}>
                  <span>{card.title}</span>
                  <small>
                    {card.who}
                    {'flag' in card && card.flag ? <em>{card.flag}</em> : null}
                  </small>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
