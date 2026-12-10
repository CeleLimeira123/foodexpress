import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
export default function NotFoundPage(){return <section className="panel"><SEO title="404" description="Página no encontrada"/><h1>404</h1><p>Página no encontrada.</p><Link to="/">Volver al inicio</Link></section>}
