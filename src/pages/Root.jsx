import { Outlet, ScrollRestoration } from "react-router-dom";
import Nav from "../components/Nav";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from "@/components/Footer";
function Root() {
  AOS.init({
    duration: 1400,
    offset: 100,
    once: true,
  });
  return (
    <div className="Root">
        <Nav />
        <Outlet />
        <ScrollRestoration />
        <Footer />
    </div>
  )
}

export default Root