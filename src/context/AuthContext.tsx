import {createContext,useContext,useEffect,useState} from 'react'; import type {ReactNode} from 'react'; import type {Usuario} from '../types/auth'; import {loginApi,verifyApi,logoutApi} from '../services/authApi';
const AuthContext=createContext<{user:Usuario|null;loading:boolean;login:(u:string,p:string)=>Promise<Usuario>;logout:()=>Promise<void>}|null>(null);
export function AuthProvider({children}:{children:ReactNode}){const [user,setUser]=useState<Usuario|null>(null);const [loading,setLoading]=useState(true);
useEffect(()=>{let active=true;const clear=()=>{localStorage.removeItem('token');setUser(null);};window.addEventListener('session-expired',clear);if(localStorage.getItem('token'))verifyApi().then(u=>{if(active)setUser(u);}).catch(()=>{if(active)clear();}).finally(()=>{if(active)setLoading(false);});else setLoading(false);return()=>{active=false;window.removeEventListener('session-expired',clear);};},[]);
async function login(u:string,p:string){const r=await loginApi(u,p);localStorage.setItem('token',r.token);setUser(r.user);return r.user;}
async function logout(){try{await logoutApi();}catch{}finally{localStorage.removeItem('token');setUser(null);}}
return <AuthContext.Provider value={{user,loading,login,logout}}>{children}</AuthContext.Provider>}
export function useAuth(){const c=useContext(AuthContext);if(!c)throw new Error('AuthProvider requerido');return c;}
