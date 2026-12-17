import img from '../../assets/work/kolapata.png';
import type { CaseStudy } from './types';

export const kolapata: CaseStudy = {
  id: 'kolapata',
  sheet: '02.4',
  name: 'Kolapata',
  kind: 'Online ordering and delivery platform for a restaurant',
  url: 'https://kolapata.com.bd/',
  img,
  imgAlt: 'Kolapata home page: "Fresh homestyle meals, delivered to your door" with an Order Now button',
  role: 'All frontend; shared backend, deployment and testing',
  team: '2-person team',
  year: '2026',
  summary:
    'Customers order homestyle meals for delivery and track them; the kitchen runs orders, menu, customers and campaigns from an admin panel.',
  system: {
    apps: [
      { name: 'Ordering site', tech: 'React · TypeScript' },
      { name: 'Admin panel', tech: 'React' },
    ],
    services: [{ name: 'Ordering API', tech: 'Node.js · Express' }],
    data: [
      { name: 'PostgreSQL', tech: 'orders · menu' },
      { name: 'Docker', tech: 'deployment' },
    ],
  },
  notes: [
    'Phone OTP at checkout, remembered for 3 days on the same phone and address.',
    'Detects the customer’s location and blocks orders outside the delivery zones.',
    'Full order lifecycle, from placed to delivered, with printable invoices and labels.',
    'Dashboard with profit, order and customer trends, top dishes, stock alerts and abandoned checkouts.',
  ],
  stack: ['React', 'TypeScript', 'Zustand', 'Node.js', 'Express', 'PostgreSQL', 'jsPDF', 'Docker'],

  description:
    'Case study: Kolapata, a restaurant ordering and delivery platform in Bangladesh with OTP checkout, delivery zones and an analytics admin. Built by two.',
  platforms: 'Web (customer site and admin panel)',
  status: 'Live',
  tldr: [
    'A restaurant’s own ordering site and kitchen admin.',
    'I built all of the frontend, and shared the backend, deployment and testing with one other developer.',
    'OTP checkout, delivery-zone checks, order tracking, printable invoices and a sales dashboard.',
  ],
  brief: [
    'Kolapata sells fresh homestyle meals for delivery. It needed its own ordering channel: customers browse the menu, order and track delivery, and the kitchen manages everything in one place.',
    'Orders had to be real (verified phone numbers, deliverable addresses), and the owners wanted to see sales, customers and stock at a glance.',
  ],
  owned: [
    'The whole customer site: menu, cart with variants and add-ons, checkout, tracking',
    'The whole admin panel: dashboard, orders, menu, customers, campaigns',
    'A share of the API, deployment and testing',
  ],
  notOwned: ['The rest of the backend, built by my teammate'],
  decisions: [
    {
      title: 'Verify the phone once, not every time',
      context: 'Fake and mistyped numbers lead to wasted deliveries, but repeat customers hate OTPs.',
      decision: 'Checkout asks for a phone OTP, then remembers the verification for 3 days for the same phone and address.',
      why: 'Every new order is tied to a real number while regulars still check out in seconds.',
    },
    {
      title: 'Check the address before the order',
      context: 'The kitchen only delivers to certain areas.',
      decision: 'The site detects the customer’s location, matches it against delivery zones and blocks checkout outside them.',
      why: 'No more accepting orders that can’t be delivered and then calling to cancel.',
    },
    {
      title: 'Save abandoned carts on the server',
      context: 'Many visitors fill a cart and leave.',
      decision: 'Carts sync to the server, and the dashboard counts abandoned checkouts for follow-up.',
      why: 'The owners can see where orders are lost, and the admin’s campaigns can follow up on them.',
    },
  ],
  systemNote:
    'Both apps call one Express API backed by PostgreSQL. The whole stack, including the database, runs in Docker with one start script, and seed data makes local setup a single command.',
  stackGroups: [
    { label: 'Frontend', items: ['React', 'TypeScript', 'Zustand', 'jsPDF'] },
    { label: 'Backend', items: ['Node.js', 'Express'] },
    { label: 'Data & infra', items: ['PostgreSQL', 'Docker'] },
  ],
  outcome: ['Live at kolapata.com.bd, taking orders for the restaurant.'],
  captions: {
    'web-01-menu': 'Menu with categories',
    'web-02-cart-addons': 'Cart with variants and add-ons',
    'web-03-checkout-otp-zone': 'Checkout with OTP and delivery-zone check',
    'web-04-order-tracking': 'Order tracking',
    'admin-01-dashboard': 'Admin: sales dashboard',
    'admin-02-orders': 'Admin: orders',
    'admin-03-order-invoice-pdf': 'Admin: invoice and label PDF',
    'admin-04-menu-editor': 'Admin: menu editor',
  },
};
