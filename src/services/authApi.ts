import {api} from './api'; import type {Usuario} from '../types/auth';
export async function loginApi(usuario:string,password:string){return (await api.post<{success:boolean;token:string;user:Usuario}>('/login.php',{usuario,password})).data;}
export async function verifyApi(){return (await api.get<{success:boolean;user:Usuario}>('/verify.php')).data.user;}
export async function logoutApi(){await api.get('/logout.php');}
