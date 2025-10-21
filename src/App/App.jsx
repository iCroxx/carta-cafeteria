import './App.css'
import Contenedor from './Contenedor/Contenedor'

export default function App() {
  const categorias = [
    {
      category: "coffee",
      imagen: "https://cdn.freecodecamp.org/curriculum/css-cafe/coffee.jpg",
      producto: [
        { "name": "Donut", "price": 1.50 },
        { "name": "Cherry Pie", "price": 2.75 },
        { "name": "Cheesecake", "price": 3.00 },
        { "name": "Cinnamon Roll", "price": 2.50 }
      ]
    },
    {
      category: "desserts",
      imagen: "https://cdn.freecodecamp.org/curriculum/css-cafe/pie.jpg",
      producto: [
        { "name": "Donut", "price": 1.50 },
        { "name": "Cherry Pie", "price": 2.75 },
        { "name": "Cheesecake", "price": 3.00 },
        { "name": "Cinnamon Roll", "price": 2.50 }
      ]
    }
  ]

  return (
    <div className ="contenedor">
      <Contenedor categorias={categorias} />
    </div>
  )

}