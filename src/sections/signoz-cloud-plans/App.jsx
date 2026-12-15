'use client';
const plans = [
  { name: 'Developer Free', description: 'Candy CLI, Candy MCP, AI Skills, 46 official Candy UI sections, @caartzee/storefront-sdk, 99+ V2 APIs & Webhooks.', price: '$0/month' },
  { name: 'Agency & Reseller Partner', description: 'Client store transfers, scoped collaborator access, Agency Reseller pricing & recurring monthly merchant commissions.', price: 'Recurring Revenue' },
];

export default function App() {
  return <main>
    <section id="plans" className="cloud-plans" aria-label="Caartzee Developer and Partner plans">
      <div className="plan-border">
        <div className="plan-grid">
          <div className="introduction">
            <div>
              <p className="eyebrow"><span aria-hidden="true" />Built for developers &amp; agencies</p>
              <h2>Start Building on Caartzee</h2>
            </div>
            <a className="get-started" href="https://app.caartzee.com/developer/register" target="_blank" rel="noopener noreferrer">Open Developer Portal<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
          </div>
          {plans.map(plan => <article className="plan" key={plan.name}>
            <div><h3>{plan.name}</h3><p className="description">{plan.description}</p></div>
            <div><p className="price-label">{plan.name === 'Developer Free' ? 'Free forever' : 'Partner upside'}</p><p className="price">{plan.price}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  </main>;
}
