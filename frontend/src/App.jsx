import {useState, useEffect} from 'react';
import ProductoService from './services/ProductoService.js';

const servicio = new ProductoService();

function App(){
    const [productos, setProductos] = useState([]);

    const[error, setError] = useState("");

    const cargarProductos = async () => {
      try{
        const datos = await servicio.obtenerProductos();
        setProductos(datos);
        console.log(datos);
      }catch(e){
        setError(e.message);
      }
    };

    useEffect(() => {cargarProductos();}, []);

    return(
      <div>
        <h1> Sistema de Inventario</h1>

        <h2>Lista de productos</h2>

        <p>{error}</p>

        {
          productos.map(p => (
            <div key={p.idProducto}>
              <h3>{p.nombre}</h3>
              <p>Precio: {p.precio} Bs</p>
              <p>Stock: {p.stock}</p>
              <p>
                Valor total: {p.calcularValorInventario()} Bs
              </p>
              <hr />
            </div>
          ))
        }
      </div>    
    );
  }

  export default App;