const SOURCES: { what: string; from: string; href: string }[] = [
  { what: 'Rents, bills, petrol, eating out, preschool and international school fees, groceries', from: 'Numbeo, December 2026', href: 'https://www.numbeo.com/cost-of-living/country_result.jsp?country=India' },
  { what: 'PM2.5 by district, 2023, converted to the CPCB index', from: 'Air Quality Life Index, University of Chicago', href: 'https://aqli.epic.uchicago.edu/data-download' },
  { what: 'Tap water samples, 2019', from: 'Bureau of Indian Standards', href: 'https://www.bis.gov.in/wp-content/uploads/2019/11/Drinking_Water_20112019.pdf' },
  { what: 'Blood pressure, blood sugar and weight, 2019-21', from: 'NFHS-5 district fact sheets', href: 'https://dhsprogram.com/publications/publication-OF43-Other-Fact-Sheets.cfm' },
  { what: 'Hospitals and health centres, December 2026', from: '© OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright' },
  { what: 'Urban area population, 2023', from: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/List_of_million-plus_urban_agglomerations_in_India' },
  { what: 'Health cover premiums', from: 'Star Family Health Optima chart, 2026', href: 'https://www.policyx.com/health-insurance/articles/star-family-health-optima-premium-chart/' },
  { what: 'Income tax slabs, 2026-27', from: 'Moneylife on Budget 2026-27', href: 'https://www.moneylife.in/article/budget-202627-no-change-in-incometax-slabs-fm-offers-compliance-relief-for-individuals/79540.html' },
  { what: 'Provident fund ceiling of ₹25,000 from 17 September 2026', from: 'SCC Online', href: 'https://www.scconline.com/blog/post/2026/09/19/labour-ministry-notifies-25000-wage-ceiling-under-social-security-code/' },
  { what: 'Map outline', from: 'Natural Earth', href: 'https://www.naturalearthdata.com/' },
]

export function Sources() {
  return (
    <footer>
      <details>
        <summary>Where the numbers come from</summary>
        <ul>
          {SOURCES.map((s) => <li key={s.what}>{s.what}: <a href={s.href}>{s.from}</a></li>)}
        </ul>
        <p>
          Job density ratings, lifestyle budgets, car prices, CBSE and state school fees, gift budgets and purifier costs are our own estimates.
          Treat the result as a well-founded starting point for a negotiation, not financial advice. Your answers stay in this browser.
        </p>
      </details>
    </footer>
  )
}
