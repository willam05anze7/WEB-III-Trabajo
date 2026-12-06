export default class Producto{
    constructor(idProducto,codigo, nombre, descripcion, categoria, precio, stock){
        this.idProducto = idProducto;
        this.codigo = codigo;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
    }

    calcularValorInventario(){
        return this.precio * this.stock;
    }

    tieneStock(){
    return this.stock > 0;
    }


    aumentarStock(cantidad){
        if(Number.isInteger(cantidad) && cantidad > 0){
            this.stock += cantidad;
        }
    }

    disminuirStock(cantidad){
        if(Number.isInteger(cantidad) && cantidad > 0 && cantidad <= this.stock){
            this.stock -= cantidad;
        }
    }
}