
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

import banner from '../imagen/banner.jpg';
import hamburguesa from '../imagen/hamburguesa.webp';
import pizza from '../imagen/pizza.webp';
import pollo from '../imagen/pollo.jpg';
import papas from '../imagen/papas.webp';
import bebidas from '../imagen/bebidas.webp';
import postre from '../imagen/postre.webp';
import restaurante from '../imagen/restaurante.webp';
import delivery from '../imagen/delivery.webp';

const menu = [
  {nombre:'Hamburguesa artesanal', precio:35, foto:hamburguesa, descripcion:'Carne jugosa, queso y vegetales frescos.'},
  {nombre:'Pizza familiar', precio:80, foto:pizza, descripcion:'Masa artesanal y delicioso queso mozzarella.'},
  {nombre:'Pollo broaster', precio:45, foto:pollo, descripcion:'Crujiente por fuera y jugoso por dentro.'},
  {nombre:'Papas fritas', precio:20, foto:papas, descripcion:'Doradas y crujientes.'},
  {nombre:'Bebidas refrescantes', precio:12, foto:bebidas, descripcion:'El complemento ideal para tu comida.'},
  {nombre:'Postres', precio:25, foto:postre, descripcion:'Un delicioso final para tu pedido.'}
];

export default function HomePage(){
  
  return (
    <>
      <SEO title="Restaurante y Delivery"
        description="FoodExpress, restaurante y gestion de pedidos y entregas en Cochabamba."/>

      <section className="food-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.88),rgba(0,0,0,.25)),url(${banner})`}}>
        <div>
          <p className="food-tag">RESTAURANTE & DELIVERY</p>
          <h1>El mejor sabor,<br/> hasta tu puerta.</h1>
          <p>Disfruta tus platos favoritos con FoodExpress.</p>
          <div className="actions">
            <a className="button" href="#menu">Explorar menu</a>
            <Link className="button food-outline" to="/login">Ingresar al sistema</Link>
          </div>
        </div>
      </section>

      <section className="food-benefits">
        <article><h3>Ingredientes frescos</h3><p>Calidad en cada plato.</p></article>
        <article><h3>Entregas organizadas</h3><p>Consulta el estado de tus pedidos.</p></article>
        <article><h3>Atencion de calidad</h3><p>Una mejor experiencia gastronomica.</p></article>
      </section>

      <section id="menu" className="food-section">
        <p className="eyebrow">NUESTRO MENU</p>
        <h2>Descubre nuestros favoritos</h2>
        <div className="food-grid">
          {menu.map(p=>(
            <article className="food-card" key={p.nombre}>
              <img src={p.foto} alt={p.nombre} loading="lazy"/>
              <div>
                <h3>{p.nombre}</h3>
                <p>{p.descripcion}</p>
                <strong>Bs {p.precio.toFixed(2)}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="food-split">
        <img src={restaurante} alt="Interior de FoodExpress" loading="lazy"/>
        <div>
          <p className="eyebrow">SOBRE NOSOTROS</p>
          <h2>Pasion por la buena comida</h2>
          <p>FoodExpress combina gastronomia y tecnologia para facilitar la gestion de pedidos y entregas.</p>
        </div>
      </section>

      <section className="food-split">
        <div>
          <p className="eyebrow">DELIVERY</p>
          <h2>Del restaurante a tu puerta</h2>
          <p>Controla los pedidos desde su preparacion hasta la entrega final.</p>
          <Link className="button" to="/login">Consultar pedidos</Link>
        </div>
        <img src={delivery} alt="Servicio de entrega a domicilio" loading="lazy"/>
      </section>

      <section className="food-section">
        <p className="eyebrow">FOODEXPRESS</p>
        <h2>Gestion inteligente de pedidos</h2>
        <p>Administra pedidos, estados, ventas y entregas desde un solo sistema moderno y responsivo.</p>
      </section>
    </>
  );
}
