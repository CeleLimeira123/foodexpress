import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
export default function MainLayout(){return <><Navbar/><main><Outlet/></main><footer>© 2026 FoodExpress · Restaurante y Delivery · El mejor sabor hasta tu puerta.</footer></>}
