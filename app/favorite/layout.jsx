import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/footer/Footer";

export default function ShopLayout({ children }) {
    return (<div><Navbar />{children}<Footer /></div>);
}
