import Product from './Product/Product'
import './Products.css'


export default function Products ({category, imagen, producto}) {
    

    return (
        <main className="main">
            <h2 className="h2-main">{category.toUpperCase()}</h2>
            <img src= {imagen} alt={category} />
            <ul>
                {producto.map((product) =>(
                    <Product 
                    name={product.name}
                    price= {product.price}
                    />
                ))}
            </ul>
        </main>
    )
}