import type {Pedido} from '../types/pedido';

import hamburguesa from '../imagen/hamburguesa.webp';
import pizza from '../imagen/pizza.webp';
import pollo from '../imagen/pollo.jpg';
import papas from '../imagen/papas.webp';
import bebidas from '../imagen/bebidas.webp';
import postre from '../imagen/postre.webp';
import delivery from '../imagen/delivery.webp';

function foto(producto:string){
  const p=producto.toLowerCase();
  if(p.includes('hamburguesa')) return hamburguesa;
  if(p.includes('pizza')) return pizza;
  if(p.includes('pollo')) return pollo;
  if(p.includes('papas')) return papas;
  if(p.includes('bebida')) return bebidas;
  if(p.includes('postre')) return postre;
  return delivery;
}

export default function PedidoTable({
  pedidos,admin,onEdit,onDelete
}:{
  pedidos:Pedido[];
  admin:boolean;
  onEdit:(p:Pedido)=>void;
  onDelete:(id:number)=>void;
}){
  const pasos=['Pendiente','Preparando','En camino','Entregado'];

  return (
    <div className="tablewrap">
      <table className="orders-table">
        <caption>Listado de pedidos y entregas</caption>
        <thead>
          <tr>
            {['Pedido','Cliente','Producto','Cantidad','Total','Direccion','Estado','Fecha',...(admin?['Acciones']:[])].map(h=>(
              <th scope="col" key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pedidos.map(p=>(
            <tr key={p.id}>
              <td><strong>#{p.id}</strong></td>
              <td>
                <strong>{p.cliente}</strong>
                <small>{p.telefono}</small>
              </td>
              <td>
                <div className="order-product">
                  <img src={foto(p.producto)} alt={p.producto} loading="lazy"/>
                  <span>{p.producto}</span>
                </div>
              </td>
              <td>{p.cantidad}</td>
              <td><strong>Bs {Number(p.total).toFixed(2)}</strong></td>
              <td><small>{p.direccion}</small></td>
              <td>
                <span className={'order-status estado-'+p.estado.toLowerCase().replace(/ /g,'-')}>
                  {p.estado}
                </span>
                {p.estado!=='Cancelado'&&(
                  <div className="tracking" aria-label={'Estado de entrega: '+p.estado}>
                    {pasos.map((paso,i)=>(
                      <span key={paso} title={paso}
                        className={i<=pasos.indexOf(p.estado)?'active':''}/>
                    ))}
                  </div>
                )}
              </td>
              <td><small>{p.fecha}</small></td>
              {admin&&(
                <td>
                  <div className="actions">
                    <button className="secondary" onClick={()=>onEdit(p)}>Editar</button>
                    <button className="danger" onClick={()=>onDelete(p.id)}>Eliminar</button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!pedidos.length&&<p>No hay pedidos que coincidan.</p>}
    </div>
  );
}
