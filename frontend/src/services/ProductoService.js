import Producto from "../models/Producto.js";

export default class ProductoService{
    constructor(){
        this.url = "./data/productos.json";
    }

    async obtenerProductos(){
        const respuesta = await fetch(this.url,{method: "GET"});
        if(!respuesta.ok){
            throw new Error("Error al obtener Productos");
        }

        const datos = await respuesta.json();

        const productos = datos.map(p => new Producto(
            p.idProducto,
            p.codigo,
            p.nombre,
            p.descripcion,
            p.categoria,
            p.precio,
            p.stock
        ));

        return productos;
    }
}

