// `pages` and `size` are read from the PDF files in /public/publications.
export const topics = ['GST', 'Direct tax', 'Budget and policy', 'MSME']

export const publications = [
  { slug: 'fm-announcements-covid-19', title: 'FM announcements: COVID-19', topic: 'Budget and policy', pages: 14, size: '1.0 MB', summary: 'Compliance relaxations announced by the Finance Minister on 24 March 2020.' },
  { slug: 'gst-audit-2018-19', title: 'GST audit 2018-19', topic: 'GST', pages: 82, size: '1.4 MB', summary: 'Webinar deck on the annual return and reconciliation statement, Forms 9 and 9C.' },
  { slug: 'budget-2020-21', title: 'Budget 2020-21', topic: 'Budget and policy', pages: 21, size: '1.4 MB', summary: 'Key direct and indirect tax highlights from the Union Budget of 1 February 2020.' },
  { slug: '39th-gst-council-meeting', title: '39th GST Council meeting update', topic: 'GST', pages: 1, size: '125 KB', summary: 'New initiatives, IT solutions and changes to GST returns.' },
  { slug: 'gst-refund-timelines', title: 'GST update: extension of timelines and refund process', topic: 'GST', pages: 1, size: '151 KB', summary: 'Rule 96B and the recovery of refunds on exported goods.' },
  { slug: 'gst-directors-remuneration', title: 'GST on directors’ remuneration', topic: 'GST', pages: 6, size: '200 KB', summary: 'What the advance rulings say about GST on payments to directors.' },
  { slug: 'cbdt-residential-status', title: 'CBDT clarification on residential status', topic: 'Direct tax', pages: 3, size: '401 KB', summary: 'Circular 11 of 2020, for non-residents who could not leave India during lockdown.' },
  { slug: 'msme-stimulus-package', title: 'MSME stimulus package', topic: 'MSME', pages: 8, size: '271 KB', summary: 'The government-guaranteed emergency line of credit, explained.' },
  { slug: 'aar-tiger-global', title: 'AAR rejects Tiger Global’s application', topic: 'Direct tax', pages: 4, size: '171 KB', summary: 'The authority found the arrangement was designed prima facie to avoid tax.' },
  { slug: '40th-gst-council-meeting', title: '40th GST Council meeting update', topic: 'GST', pages: 1, size: '238 KB', summary: 'Key decisions, including reduced late fees for GSTR-3B.' },
  { slug: 'cbdt-extends-due-date', title: 'CBDT extends due dates', topic: 'Direct tax', pages: 2, size: '276 KB', summary: 'The notification of 24 June 2020 and its revised compliance dates.' },
  { slug: 'msme-definition-update', title: 'MSME definition update', topic: 'MSME', pages: 1, size: '234 KB', summary: 'Investment and turnover limits in force from 1 July 2020.' },
  { slug: 'mumbai-tribunal-advance-development-rights', title: 'Mumbai Tribunal on advances received for development rights', topic: 'Direct tax', pages: 3, size: '374 KB', summary: 'When income accrues to a developer: on performance, not on receipt of money.' },
].map((p) => ({ ...p, year: 2020, href: `/publications/${p.slug}.pdf` }))
