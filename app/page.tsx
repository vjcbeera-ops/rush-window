const simulatorUrl = 'https://share.gemini.google/vyuM2BtPH8rG'

const examples = [
  { stations: '02', capacity: '40', overflow: '14', status: 'Over capacity', className: 'ticket ticket-over' },
  { stations: '03', capacity: '60', overflow: '00', status: 'Within capacity', className: 'ticket ticket-fit' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OrderTicket({ stations, capacity, overflow, status, className }: (typeof examples)[number]) {
  return (
    <article className={className} aria-label={`${stations} stations: capacity ${capacity} orders per hour, ${Number(overflow)} overflow orders`}>
      <div className="ticket-topline">
        <span className="ticket-brand">RUSH WINDOW</span>
        <span className="ticket-status"><span className="status-dot" />{status}</span>
      </div>
      <div className="ticket-rule" />
      <div className="ticket-meta">
        <span>ILLUSTRATIVE SAMPLE</span>
        <span>01 HOUR</span>
      </div>
      <div className="ticket-demand">
        <span>DEMAND</span>
        <strong>54 <small>orders / hr</small></strong>
      </div>
      <div className="ticket-equation">
        <div><span>STATIONS</span><strong>{stations}</strong></div>
        <span className="multiply">×</span>
        <div><span>SERVICE TIME</span><strong>3 <small>min / order</small></strong></div>
      </div>
      <div className="ticket-rule ticket-dashed" />
      <div className="ticket-result">
        <div><span>CAPACITY</span><strong>{capacity}<small>orders / hr</small></strong></div>
        <div className="overflow-value"><span>OVERFLOW</span><strong>{overflow}<small>orders</small></strong></div>
      </div>
      <div className="ticket-bar" aria-hidden="true">
        <span className="bar-demand" />
        <span className="bar-capacity" style={{ width: `${(Number(capacity) / 60) * 100}%` }} />
      </div>
      <div className="bar-labels"><span>0</span><span>54 demand</span><span>60</span></div>
      <div className="ticket-bottom"><span>THANK YOU FOR THE ORDER</span><span>RW—{stations}</span></div>
    </article>
  )
}

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Rush Window home"><span className="wordmark-mark">rw</span><span>RUSH WINDOW</span></a>
        <nav aria-label="Main navigation"><a href="#example">The example</a><a href="#model">How it works</a></nav>
        <a className="header-cta" href={simulatorUrl} target="_blank" rel="noreferrer">Open simulator <ArrowIcon /></a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />A HANDSHAKE LEARNING PROJECT</p>
          <h1 id="hero-title">Make room<br />for the <em>rush.</em></h1>
          <p className="hero-intro">A food truck capacity simulator for seeing how demand, station count, and service time shape the hour ahead.</p>
          <a className="primary-cta" href={simulatorUrl} target="_blank" rel="noreferrer">Open the simulator <ArrowIcon /></a>
          <p className="hero-note">A simple model for a very real bottleneck.</p>
        </div>
        <div className="hero-visual" aria-label="Illustrative comparison: at 54 orders per hour and 3 minutes per order, 2 stations handle 40 orders with 14 overflowing; 3 stations handle 60 orders with none overflowing.">
          <div className="visual-heading"><span>THE HOUR, ON PAPER</span><span className="visual-index">01 / 02</span></div>
          <div className="ticket-stack">
            <OrderTicket {...examples[0]} />
            <OrderTicket {...examples[1]} />
          </div>
          <p className="visual-caption"><span className="caption-mark">↳</span> One more station changes the shape of the rush.</p>
        </div>
        <div className="hero-bottom"><span>CAPACITY, MADE VISIBLE</span><a href="#example">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
      </section>

      <section className="example-section" id="example" aria-labelledby="example-title">
        <div className="section-label"><span>01</span><span>THE WORKED EXAMPLE</span></div>
        <div className="example-content">
          <h2 id="example-title">Small changes.<br /><em>Different rush.</em></h2>
          <div className="example-copy">
            <p>Start with the same hour: 54 orders arrive, and each order takes 3 minutes to prepare at a station.</p>
            <p>At 54 orders per hour, two stations leave 14 orders unserved. A third station clears the queue in this example and leaves capacity for six more orders.</p>
            <p className="fine-print">This sample uses a fixed hourly order count. Real queues vary as orders arrive and service times change.</p>
          </div>
        </div>
        <div className="comparison-strip">
          <table className="comparison-table">
            <caption className="sr-only">Illustrative hourly capacity comparison by station count</caption>
            <colgroup>
              <col className="comparison-station-column" />
              <col className="comparison-capacity-column" />
              <col className="comparison-overflow-column" />
              <col className="comparison-spare-column" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Stations</th>
                <th scope="col">Capacity / hour</th>
                <th scope="col">Overflow</th>
                <th scope="col">Spare capacity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">02</th>
                <td>40 orders</td>
                <td className="overflow-red">14 orders</td>
                <td className="spare-capacity"><strong>0</strong>{' '}<span>orders/hour</span></td>
              </tr>
              <tr>
                <th scope="row">03</th>
                <td>60 orders</td>
                <td>0 orders</td>
                <td className="spare-capacity"><strong>6</strong>{' '}<span>orders/hour</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="model-section" id="model" aria-labelledby="model-title">
        <div className="section-label section-label-light"><span>02</span><span>THE MODEL</span></div>
        <div className="model-grid">
          <h2 id="model-title">A clear view<br />of the <em>queue.</em></h2>
          <div className="model-copy">
            <p>Rush Window is an interactive demo that makes a capacity question easier to see before a busy shift.</p>
            <p>Move the controls for customer demand, number of stations, and average service time. The model updates the hourly capacity and the orders that may overflow.</p>
            <p>Hourly capacity = stations × 60 ÷ minutes per order. The model assumes each station works independently at the same average speed.</p>
            <p className="model-principle"><span>THE IDEA</span>Compare staffing and prep choices before the line forms.</p>
            <a className="text-cta" href={simulatorUrl} target="_blank" rel="noreferrer">Try the simulator <ArrowIcon /></a>
          </div>
        </div>
        <div className="formula" aria-label="Capacity depends on stations and average service time">
          <span>MORE STATIONS</span><span className="formula-symbol">+</span><span>FASTER SERVICE</span><span className="formula-arrow">→</span><span>MORE HOURLY CAPACITY</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">rw</span><span>RUSH WINDOW</span></a>
        <p>Made by <strong>Victor John Clement Beera</strong><br />for a Handshake learning project.</p>
        <a className="footer-link" href={simulatorUrl} target="_blank" rel="noreferrer">Open the simulator <ArrowIcon /></a>
      </footer>
    </main>
  )
}
