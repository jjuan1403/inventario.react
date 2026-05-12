import { useEffect, useState } from "react";

function App() {

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        fetch("https://localhost:7142/api/products")
            .then((response) => response.json())
            .then((data) => setProductos(data))
            .catch((error) => console.error(error));

    }, []);

    return (
        <div>
            <h1>Lista de Productos</h1>

            <ul>
                {
                    productos.map((producto) => (
                        <li key={producto.id}>
                            {producto.nombre} - {producto.categoria} - ₡{producto.precio} - Stock: {producto.stock}
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export default App;