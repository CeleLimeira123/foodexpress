export type Rol = 'Administrador' | 'Invitado';
export interface Usuario { id: number; usuario: string; rol: Rol }
