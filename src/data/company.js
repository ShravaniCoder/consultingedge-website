export const SITE_URL = 'https://consultingedge.in'

export const company = {
  name: 'ConsultingEdge',
  founded: 2012,
  phone: '+91 88506 69519',
  phoneHref: 'tel:+918850669519',
  email: 'info@consultingedge.in',
  address: {
    lines: ['204, Avior Corporate Park', 'Nirmal Galaxy, LBS Road', 'Opp. Johnson & Johnson Ltd', 'Mulund West, Mumbai 400080', 'Maharashtra, India'],
    street: '204, Avior Corporate Park, Nirmal Galaxy, LBS Road, Mulund West',
    city: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400080',
    country: 'IN',
  },
  mapEmbed:
    'https://maps.google.com/maps?q=Avior%20Corporate%20Park%2C%20LBS%20Road%2C%20Mulund%20West%2C%20Mumbai%20400080&z=16&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Avior%20Corporate%20Park%2C%20LBS%20Road%2C%20Mulund%20West%2C%20Mumbai%20400080',
  social: [
    { id: 'facebook', label: 'ConsultingEdge on Facebook', href: 'https://www.facebook.com/IndiaConsultingEdge/' },
    { id: 'instagram', label: 'ConsultingEdge on Instagram', href: 'https://www.instagram.com/consultingedge/' },
    { id: 'linkedin', label: 'Keval on LinkedIn', href: 'https://www.linkedin.com/company/consultingedge/' },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about-us/' },
  { label: 'Services', to: '/services/' },
  { label: 'Publications', to: '/publications/' },
  { label: 'Contact', to: '/contact/' },
]
