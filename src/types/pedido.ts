export type EstadoPedido = 'Pendiente' | 'Preparando' | 'En camino' | 'Entregado' | 'Cancelado';
export interface Pedido { id: number; cliente: string; telefono: string; direccion: string; producto: string; cantidad: number; total: number; estado: EstadoPedido; fecha: string }
