import {useEffect,useMemo,useState} from 'react';
import type {Pedido} from '../types/pedido';
import {getPedidos,savePedido,deletePedido} from '../services/pedidoService';
import type {PedidoInput} from '../services/pedidoService';
import {errorMessage} from '../services/api';
import PedidoForm,{estados} from '../components/PedidoForm';
import PedidoTable from '../components/PedidoTable';
import SEO from '../components/SEO';

type Estado = 'Pendiente' | 'Preparando' | 'En camino' | 'Entregado' | 'Cancelado';

const columnas: Estado[] = ['Pendiente','Preparando','En camino','Entregado','Cancelado'];

export default function OrdersPage({admin}:{admin:boolean}){
  const [orders,setOrders] = useState<Pedido[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [msg,setMsg] = useState('');
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('');
  const [form,setForm] = useState<Pedido|null|undefined>(undefined);

  async function refresh(){
    setLoading(true);
    setError('');
    try{
      const data = await getPedidos();
      setOrders(data);
    }catch(e){
      setError(errorMessage(e));
    }finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    void refresh();
  },[]);

  async function save(p:PedidoInput){
    await savePedido(p,form?.id);
    setForm(undefined);
    setMsg('Pedido guardado correctamente.');
    await refresh();
  }

  async function remove(id:number){
    if(!window.confirm('Eliminar este pedido?')) return;
    setError('');
    setMsg('');
    try{
      await deletePedido(id);
      setMsg('Pedido eliminado.');
      await refresh();
    }catch(e){
      setError(errorMessage(e));
    }
  }

  async function changeStatus(pedido:Pedido, estado:Estado){
    try{
      setError('');
      setMsg('');
      await savePedido({
        cliente: pedido.cliente,
        telefono: pedido.telefono,
        direccion: pedido.direccion,
        producto: pedido.producto,
        cantidad: pedido.cantidad,
        total: Number(pedido.total),
        estado
      }, pedido.id);
      setMsg('Estado actualizado correctamente.');
      await refresh();
    }catch(e){
      setError(errorMessage(e));
    }
  }

  const visible = useMemo(()=>(
    orders.filter(p =>
      (!filter || p.estado === filter) &&
      `${p.id} ${p.cliente} ${p.producto} ${p.telefono} ${p.direccion}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  ),[orders,filter,search]);

  const grouped = useMemo(()=>{
    return columnas.reduce((acc,estado)=>{
      acc[estado] = visible.filter(p=>p.estado===estado);
      return acc;
    }, {} as Record<Estado, Pedido[]>);
  },[visible]);

  const ventas = orders
    .filter(p=>p.estado==='Entregado')
    .reduce((sum,p)=>sum+Number(p.total),0);

  const stats = [
    {titulo:'Total de pedidos', valor:orders.length},
    {titulo:'Pendientes', valor:orders.filter(p=>p.estado==='Pendiente').length},
    {titulo:'Preparando', valor:orders.filter(p=>p.estado==='Preparando').length},
    {titulo:'En camino', valor:orders.filter(p=>p.estado==='En camino').length},
    {titulo:'Entregados', valor:orders.filter(p=>p.estado==='Entregado').length},
    {titulo:'Ventas entregadas', valor:'Bs '+ventas.toFixed(2)},
  ];

  function exportar(){
    const escape=(v:unknown)=>{
      const s=String(v??'');
      const safe=/^[=+@\-\t\r\n]/.test(s) ? "'"+s : s;
      return '"'+safe.replace(/"/g,'""')+'"';
    };

    const rows = [
      ['ID','Cliente','Telefono','Direccion','Producto','Cantidad','Total','Estado','Fecha'],
      ...visible.map(p=>[p.id,p.cliente,p.telefono,p.direccion,p.producto,p.cantidad,p.total,p.estado,p.fecha])
    ];

    const csv = rows.map(r=>r.map(escape).join(';')).join('\r\n');
    const blob = new Blob(['\uFEFF'+csv], {type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'foodexpress-pedidos.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  return (
    <div className="food-dashboard">
      <SEO
        title={admin ? 'Administracion de pedidos' : 'Consulta de pedidos'}
        description="Control de pedidos y entregas de FoodExpress"
      />

      <section className="food-dashboard-head">
        <div>
          <p className="food-tag">{admin ? 'PANEL ADMINISTRATIVO' : 'PANEL INVITADO - SOLO LECTURA'}</p>
          <h1>Centro de operaciones</h1>
          <p>Visualiza y organiza los pedidos del restaurante por estado.</p>
        </div>
        {admin && <button onClick={()=>setForm(null)}>+ Nuevo pedido</button>}
      </section>

      <div className="food-stats">
        {stats.map(s=>(
          <article key={s.titulo}>
            <p>{s.titulo}</p>
            <strong>{s.valor}</strong>
          </article>
        ))}
      </div>

      {admin && form !== undefined && (
        <PedidoForm
          key={form?.id ?? 'new'}
          pedido={form}
          onSave={save}
          onCancel={()=>setForm(undefined)}
        />
      )}

      <section className="panel orders-panel">
        <div className="dashboard-head">
          <div>
            <h2>Filtros y acciones</h2>
            <p>{visible.length} pedidos encontrados</p>
          </div>
          <div className="actions">
            <button className="secondary" onClick={refresh}>Actualizar</button>
            {admin && <button onClick={exportar}>Exportar CSV</button>}
          </div>
        </div>

        <div className="fields">
          <label>Buscar pedido
            <input
              value={search}
              onChange={e=>setSearch(e.target.value)}
              placeholder="Cliente, producto, direccion, telefono..."
            />
          </label>
          <label>Filtrar por estado
            <select value={filter} onChange={e=>setFilter(e.target.value)}>
              <option value="">Todos los estados</option>
              {estados.map(s=><option key={s}>{s}</option>)}
            </select>
          </label>
        </div>

        {msg && <p role="status" className="success">{msg}</p>}
        {error && <p role="alert" className="error">{error}</p>}
      </section>

      <section className="kanban-section">
        <div className="kanban-header">
          <h2>Tablero de cocina Kanban</h2>
          <p>Organiza visualmente los pedidos segun su estado.</p>
        </div>

        <div className="kanban-board">
          {columnas.map(col=>(
            <div className="kanban-column" key={col}>
              <div className={'kanban-column-head estado-'+col.toLowerCase().replace(/ /g,'-')}>
                <h3>{col}</h3>
                <span>{grouped[col].length}</span>
              </div>

              <div className="kanban-cards">
                {grouped[col].length===0 && (
                  <div className="kanban-empty">Sin pedidos</div>
                )}

                {grouped[col].map(p=>(
                  <article className="kanban-card" key={p.id}>
                    <div className="kanban-card-top">
                      <strong>#{p.id} · {p.cliente}</strong>
                      <span className={'order-status estado-'+p.estado.toLowerCase().replace(/ /g,'-')}>
                        {p.estado}
                      </span>
                    </div>

                    <p className="kanban-producto">{p.producto}</p>

                    <ul className="kanban-meta">
                      <li><strong>Cantidad:</strong> {p.cantidad}</li>
                      <li><strong>Total:</strong> Bs {Number(p.total).toFixed(2)}</li>
                      <li><strong>Telefono:</strong> {p.telefono}</li>
                      <li><strong>Direccion:</strong> {p.direccion}</li>
                    </ul>

                    <small>{p.fecha}</small>

                    {admin && (
                      <div className="kanban-actions">
                        <select
                          value={p.estado}
                          onChange={e=>changeStatus(p, e.target.value as Estado)}
                        >
                          {columnas.map(est=><option key={est} value={est}>{est}</option>)}
                        </select>

                        <div className="actions">
                          <button className="secondary" onClick={()=>setForm(p)}>Editar</button>
                          <button className="danger" onClick={()=>remove(p.id)}>Eliminar</button>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel orders-panel">
        <div className="dashboard-head">
          <div>
            <h2>Tabla detallada</h2>
            <p>Vista complementaria del tablero Kanban</p>
          </div>
        </div>

        {loading ? (
          <p role="status">Cargando pedidos...</p>
        ) : (
          <PedidoTable pedidos={visible} admin={admin} onEdit={setForm} onDelete={remove} />
        )}
      </section>
    </div>
  );
}
