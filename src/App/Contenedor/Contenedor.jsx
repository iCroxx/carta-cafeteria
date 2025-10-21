import Spacer from "./Spacer/Spacer";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import Products from "./Products/Products";
import './Contenedor.css'


export default function Contenedor ({categorias}) {
    return (
        <>
            <Header/>
            <Spacer/>
            {categorias.map((cat) =>(
                <Products 
                category= {cat.category} 
                imagen= {cat.imagen}
                producto= {cat.producto}
                />
            ))}
            <Spacer/>
            <Footer/>
        </>
    )
}