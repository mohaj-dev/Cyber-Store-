import { Outlet } from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';
export default function MainLay() {
  return (
    <div className="w-full flex flex-col">
      <Header  />
      <Outlet />
      <Footer  />
    </div>
  );
}