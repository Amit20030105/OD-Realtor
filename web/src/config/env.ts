/**
 * Centralized Application Environment Configuration
 * Safe for both Client and Server execution in Next.js
 */

export const env = {
  // API URL: dynamically retrieved from env or defaults to localhost:5000 in dev
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',

  // Canonical Site URLs
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://odrealtor.com',
  realtorsUrl: process.env.NEXT_PUBLIC_REALTORS_URL || 'https://odrealtors.com',

  // Dual-domain Gateway routing
  realtorDomain: process.env.NEXT_PUBLIC_REALTOR_DOMAIN || 'http://localhost:3000',
  realtorsDomain: process.env.NEXT_PUBLIC_REALTORS_DOMAIN || 'http://localhost:3000',

  // Company Details
  company: {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'OD Realtor Group',
    phone: process.env.NEXT_PUBLIC_PHONE || '+91 94370 00000',
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '919437000000',
    email: process.env.NEXT_PUBLIC_EMAIL || 'contact@odrealtor.com',
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || 'Plot No. 104, District Centre, Chandrasekharpur, Bhubaneswar, Odisha 751016',
    rera: process.env.NEXT_PUBLIC_RERA_REGISTRATION || 'RP/19/2024/00001 (ORERA Odisha)'
  }
};

export default env;
