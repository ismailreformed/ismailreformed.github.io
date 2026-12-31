export const profile = {
  name: 'Md Ismail Hossain',
  short: 'Ismail Hossain',
  title: 'Senior Software Engineer',
  location: 'Chittagong, Bangladesh',
  email: 'ismailreformed@gmail.com',
  phone: '+880 1822 270 500',
  phoneHref: '+8801822270500',
  github: 'https://github.com/ismailreformed',
  linkedin: 'https://www.linkedin.com/in/ismailplus',
  cv: '/cv/Md-Ismail-Hossain-CV.pdf',
  description: 'Md Ismail Hossain is a senior software engineer with 8+ years in Laravel, Vue.js, Nuxt.js and Docker. Fintech, e-commerce, shipping and SaaS products. Based in Chittagong, Bangladesh.'
}

export const stats = [
  { v: '8+', l: 'Years building software' },
  { v: '6', l: 'Products led or built' },
  { v: 'USA · NL · UAE · BD', l: 'Markets shipped to' }
]

export const jobs = [
  { when: 'Jun 2021 – Present', role: 'Senior Software Engineer', org: 'ReformedTech', sub: 'Offshore team member for Pactfi.com', points: [
    'Develop and maintain **Pactfi**, a USA-based fintech platform for private credit deal management.',
    '**Backend:** scalable APIs in Laravel, optimised database queries, third-party integrations.',
    '**Frontend:** Vue.js, Vuetify and TailwindCSS.',
    '**DevOps:** Docker (Laravel Sail) and automated workflows.',
    "Lead ReformedTech's in-house SaaS products, such as a multi-branch POS, and contributed to Google Ads API integrations."
  ] },
  { when: 'Jun 2020 – May 2021', role: 'Software Engineer', org: 'Soft Array', points: [
    'Led a team building an e-commerce application: Laravel REST APIs with a Nuxt.js and Vuetify frontend.',
    'Set up auto-deployment with CI/CD from RunCloud to UpCloud and tuned performance.'
  ] },
  { when: 'Jun 2019 – Sep 2020', role: 'Software Engineer', org: 'ReformedTech', points: [
    'Worked on international projects, learning Laravel best practices and Vue.js state management (Vuex).',
    'Contributed to in-house SaaS products such as the Property Management System (PMS).'
  ] },
  { when: 'Apr 2018 – Jan 2019', role: 'Intern Software Engineer', org: 'Soft Array', points: [
    'First hands-on experience with PHP, JavaScript and agile workflows.'
  ] }
]

export const projects = [
  { name: 'SendDesk', tag: 'Shipping platform · Netherlands', featured: true, text: 'My strongest project. An e-commerce shipping platform that lets online retailers automate shipping and returns. I led the build and managed a cross-functional team.', stack: ['Laravel', 'Nuxt.js', 'Multi-carrier', 'Label generation', 'Order sync', 'Live tracking'] },
  { name: 'Pactfi', tag: 'Fintech · New York, USA', text: 'End-to-end deal infrastructure for a private credit market platform. Backend architecture and core APIs in Laravel, Vue and Vuetify on the front, Docker (Sail) for dev and deploy.', stack: ['Laravel', 'Vue.js', 'Vuetify', 'Vuex', 'Docker'] },
  { name: 'AtoZ Vape / VapeUAE', tag: 'E-commerce · UAE', text: 'Nuxt storefronts on a Laravel API: SEO landing pages per emirate, structured data, admin back office, orders with cash on delivery, WhatsApp ordering and Google Business Profile support.', stack: ['Laravel 13', 'Nuxt 3', 'Tailwind 4', 'SEO', 'Sanctum'] },
  { name: 'Threefold', tag: 'Manufacturing · New York, USA', text: 'A digital ethical manufacturing platform that connects brands with certified factories. API development in Laravel and scalable architecture for matching and certification.', stack: ['PHP', 'Laravel', 'API design'] },
  { name: 'Dokanepos', tag: 'SaaS · Point of sale', text: 'Multi-branch POS with inventory sync and centralised reporting across branches. Led the team on Laravel and Nuxt.js with Vuex.', stack: ['Laravel', 'Nuxt.js', 'Vuex'] },
  { name: 'PMS', tag: 'SaaS · Property', text: 'A property management SaaS for package and visitor tracking, flat management and community features, with real-time notifications and multi-tenant support.', stack: ['Laravel', 'Vue.js', 'Multi-tenant'] }
]

export const skills = [
  { group: 'Languages', items: ['PHP', 'JavaScript', 'TypeScript'] },
  { group: 'Frameworks', items: ['Laravel', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Vuetify'] },
  { group: 'Data and tooling', items: ['MySQL', 'Docker', 'Postman', 'CI/CD', 'Composer'] },
  { group: 'Practices', items: ['Clean architecture', 'API design', 'Design patterns', 'Team leadership'] }
]
