import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
}

export default function SEO({title,description}:SEOProps){

  const fullTitle = `${title} | FoodExpress`;

  const image = new URL(
    '/foodexpress-og.jpg',
    window.location.origin
  ).href;

  const privatePage = /^\/(admin|guest|unauthorized)(\/|$)/
    .test(window.location.pathname);

  return (
    <Helmet htmlAttributes={{lang:'es-BO'}}>

      <title>{fullTitle}</title>

      <meta name="description" content={description}/>

      <meta name="author"
        content="Celeste Limeira Quispe Sarmiento"/>

      <meta name="robots"
        content={privatePage?'noindex, nofollow':'index, follow'}/>

      <meta property="og:title" content={fullTitle}/>

      <meta property="og:description" content={description}/>

      <meta property="og:type" content="website"/>

      <meta property="og:image" content={image}/>

      <meta property="og:image:alt"
        content="FoodExpress Restaurante y Delivery"/>

      <meta property="og:site_name" content="FoodExpress"/>

      <meta property="og:locale" content="es_BO"/>

    </Helmet>
  );
}
