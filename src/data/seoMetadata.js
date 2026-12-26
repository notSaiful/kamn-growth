export const SITE_URL = 'https://kamn.in';
export const SITE_NAME = 'KAMN';
export const LOGO_URL = SITE_URL + '/assets/kamn-social-hd.png';
export const HERO_POSTER_URL = SITE_URL + '/assets/hero-poster.jpg';
const organization = {'@type':'Organization','@id':SITE_URL+'/#organization',name:SITE_NAME,url:SITE_URL,logo:LOGO_URL,description:'KAMN builds practical AI for businesses and aims to reinvest future earnings in science, education and humanitarian work.'};
const page = (path,title,description) => ({path,title,description,canonical:SITE_URL+path,ogType:'website',image:SITE_URL+(path==='/bidnava'?'/assets/bidnava-social-v1.jpg':'/assets/kamn-social-hd.png'),themeColor:path==='/bidnava'?'#181818':'#f5f0e8',schema:{'@context':'https://schema.org','@type':'WebPage',name:title,url:SITE_URL+path,description,publisher:organization}});
export const SEO_ROUTES=[
  {...page('/','KAMN | AI for Indian Businesses & Tender Management','KAMN builds practical AI for Indian businesses. Explore Bidnava, our upcoming tender management product, and our mission to advance human progress.'),schema:{'@context':'https://schema.org','@graph':[organization,{'@type':'WebSite',name:SITE_NAME,url:SITE_URL,publisher:{'@id':organization['@id']}}]}},
  page('/mission','Our Mission | KAMN','Explore KAMN’s founding principles of integrity, excellence and justice, and our long-term mission of ethical enterprise, science, education and humanitarian service.'),
  page('/products','Products | KAMN','Explore Bidnava, KAMN’s first active venture: an AI tender management workspace currently in development.'),
  page('/bidnava','Bidnava | AI Tender Management for Indian Businesses','Discover relevant government tenders, check eligibility, prepare bid drafts and manage deadlines with AI. Explore Bidnava by KAMN and reserve early access for free.'),
  page('/privacy','Privacy | KAMN','How KAMN handles information during Bidnava early-access reservations.'),
  page('/terms','Terms | KAMN','Learn about Bidnava’s upcoming product, illustrative demonstrations and nonbinding reservations.'),
];
export function getSeoMetadata(path){const normalized=path.replace(/\/$/,'')||'/';return SEO_ROUTES.find(r=>r.path===normalized)||page(normalized,'KAMN | Technology with purpose','Explore KAMN and our first active venture, Bidnava.');}
