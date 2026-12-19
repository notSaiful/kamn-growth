export const SITE_URL = 'https://kamn-growth.vercel.app';
export const SITE_NAME = 'KAMN';
export const LOGO_URL = SITE_URL + '/assets/kamn-gold-lockup.jpg';
export const HERO_POSTER_URL = SITE_URL + '/assets/hero-poster.jpg';
const organization = {'@type':'Organization','@id':SITE_URL+'/#organization',name:SITE_NAME,url:SITE_URL,logo:LOGO_URL,description:'Technology institution building useful AI products through ethical enterprise and pursuing scientific advancement, education and humanitarian service.'};
const page = (path,title,description) => ({path,title,description,canonical:SITE_URL+path,ogType:'website',image:SITE_URL+(path==='/bidnava'?'/assets/bidnava-social-v1.jpg':'/assets/kamn-gold-lockup.jpg'),themeColor:path==='/bidnava'?'#191816':'#f5f0e8',schema:{'@context':'https://schema.org','@type':'WebPage',name:title,url:SITE_URL+path,description,publisher:organization}});
export const SEO_ROUTES=[
  {...page('/','KAMN | Technology with purpose','KAMN builds intelligent technology to create lasting economic capability, advance knowledge and serve humanity. Discover our first venture, Bidnava.'),schema:{'@context':'https://schema.org','@graph':[organization,{'@type':'WebSite',name:SITE_NAME,url:SITE_URL,publisher:{'@id':organization['@id']}}]}},
  page('/mission','Our Mission | KAMN','KAMN’s long-term vision: ethical enterprise, scientific capability, education, justice and humanitarian service.'),
  page('/products','Products | KAMN','Explore Bidnava, KAMN’s first active venture: an AI tender management workspace currently in development.'),
  page('/bidnava','Bidnava | AI Tender Management for Indian Businesses','Discover relevant government tenders, check eligibility, prepare bid drafts and manage deadlines with AI. Explore Bidnava by KAMN and reserve early access for free.'),
  page('/privacy','Privacy | KAMN','How KAMN handles information during Bidnava early-access reservations.'),
  page('/terms','Terms | KAMN','Learn about Bidnava’s upcoming product, illustrative demonstrations and nonbinding reservations.'),
];
export function getSeoMetadata(path){const normalized=path.replace(/\/$/,'')||'/';return SEO_ROUTES.find(r=>r.path===normalized)||page(normalized,'KAMN | Technology with purpose','Explore KAMN and our first active venture, Bidnava.');}
