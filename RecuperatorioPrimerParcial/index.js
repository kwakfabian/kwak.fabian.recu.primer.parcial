let hamburguesas = [
    {'id': 1, 'nombre': 'Armonia', 'precio': 12000, 'descripcion': 'Doble medallón de carne, queso cheddar, queso roquefort, huevo frito y pan con queso gratinado.', 'img': 'assets/hamburguesas/burga-1.jpg'},
    {'id': 2, 'nombre': 'Doble batalla', 'precio': 15000, 'descripcion': 'Doble medallón de carne, doble queso cheddar, doble beacon, cebolla caramelizada y pan con semillas de sésamo.', 'img': 'assets/hamburguesas/burga-2.jpg'},
    {'id': 3, 'nombre': 'Clásica Law', 'precio': 9000, 'descripcion': 'Medallón de carne, queso cheddar, panceta, cebolla crispy, salsa barbacoa, tomate, lechuga y pan con semillas de sésamo.', 'img': 'assets/hamburguesas/burga-3.jpg'},
    {'id': 4, 'nombre': 'Exotically', 'precio': 16500, 'descripcion': 'Medallón de carne, doble queso roquefort, rúcula, cebolla caramelizada, tomate, hongo portobello salteado y pan brioche con semillas.', 'img': 'assets/hamburguesas/burga-4.jpg'},
    {'id': 5, 'nombre': 'La Bestia', 'precio': 19000, 'descripcion': 'Quíntuple medallón de carne, 5 capas de cheddar, panceta en cada piso, cheddar en cada piso, queso especial derretido y pan con queso gratinado.', 'img': 'assets/hamburguesas/burga-5.jpg'},
    {'id': 6, 'nombre': 'Nuggy Chop', 'precio': 14500, 'descripcion': 'Doble medallón de carne, doble queso cheddar, doble panceta, cebolla caramelizada, Nuggets de muzzarella y pan con queso gratinado.', 'img': 'assets/hamburguesas/burga-6.jpg'},
]

let bebidas = [
     {'id': 7, 'nombre': 'Agua sin gas (1L)', 'precio': 2000, 'descripcion': 'Botella 1 litro agua Villavicencio sin gas.', 'img': 'assets/bebidas/agua-con-gas.png'},
    {'id': 8, 'nombre': 'Agua con gas (1L)', 'precio': 1500, 'descripcion': 'Botella 1 litro agua Saldan con gas.', 'img': 'assets/bebidas/agua-sin-gas.png'},
    {'id': 9, 'nombre': 'Aquarius Manzana (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de manzana.', 'img': 'assets/bebidas/aquarius-manzana.png'},
    {'id': 10, 'nombre': 'Aquarius Pomelo (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de pomelo.', 'img': 'assets/bebidas/aquarius-pomelo.png'},
    {'id': 11, 'nombre': 'Aquarius Naranja (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de naranja.', 'img': 'assets/bebidas/aquarius-naranja.png'},
    {'id': 12, 'nombre': 'Coca-Cola (1.5L)', 'precio': 4500, 'descripcion': 'Botella 1.5 litros de Coca-Cola.', 'img': 'assets/bebidas/coca-cola.png'},
    {'id': 13, 'nombre': 'Sprite (1.5L)', 'precio': 4500, 'descripcion': 'Botella 1.5 litros de Sprite.', 'img': 'assets/bebidas/sprite.png'},
]

let tragos = [
    {'id': 14, 'nombre': 'Campari', 'precio': 6000, 'descripcion': 'Vaso de Campari y jugo de naranja.', 'img': 'assets/tragos/campari.png'},
    {'id': 15, 'nombre': 'Fernet', 'precio': 7000, 'descripcion': 'Vaso de Coca-Cola y Fernet.', 'img': 'assets/tragos/fernet.png'},
    {'id': 16, 'nombre': 'Gancia', 'precio': 6000, 'descripcion': 'Vaso de Gancia y Sprite.', 'img': 'assets/tragos/gancia.png'},
    {'id': 17, 'nombre': 'Ron Havana Club', 'precio': 9000, 'descripcion': 'Vaso de Ron y Coca-Cola.', 'img': 'assets/tragos/ron.png'},
    {'id': 18, 'nombre': 'Daiquiri', 'precio': 7000, 'descripcion': 'Vaso de Daiquiri.', 'img': 'assets/tragos/daiquiri.png'},
]

let listaHamburguesas = document.querySelector("#listado-hamburguesas")
let listaBebidas = document.querySelector("#listado-bebidas")
let listaTragos = document.querySelector("#listado-tragos")

let carrito = [];
let carritoJSON = localStorage.getItem("carrito");
if(carritoJSON != null){
    carrito = JSON.parse(carritoJSON);
}

let productos = [];

    for(let i = 0; i < hamburguesas.length; i++){
        productos.push(hamburguesas[i]);
    }
    for(let i = 0; i < bebidas.length; i++){
        productos.push(bebidas[i]);
    }
    for(let i = 0; i < tragos.length; i++){
        productos.push(tragos[i]);
    }

function mostrarProducto(ulHTML, nombreProducto, listaProductos){
    let string = "";

        for(let i = 0; i < listaProductos.length; i++){
                string +=`
                    <li class="li-${nombreProducto}">
                        <img class="img-producto" src="${listaProductos[i].img}" alt="${nombreProducto}-${listaProductos[i].id}">
                        <div>
                            <h3 class="nombre-producto">${listaProductos[i].nombre}</h3>
                            <p class="precio-producto">$${listaProductos[i].precio}</p>
                            <p class="descripcion-producto">${listaProductos[i].descripcion}</p>
                        </div>
                        <div class= "contenedor-btn-agregar">    
                            <button class="btn-agregar-producto" onclick="agregarAlCarrito('${listaProductos[i].id}')"> Agregar al carrito </button>
                        </div>
                    </li>
        `
    }
    ulHTML.innerHTML = string;
}

function agregarAlCarrito(id){
    let productoExiste = carrito.some(producto => producto.id == id);
    
    if(productoExiste){
        for(let i = 0; i < carrito.length; i++){
            if(carrito[i].id == id){
                carrito[i].cantidad++;
                alert(`${carrito[i].nombre} fue sumado al carrito`)
            }
        }
    }
    else{
        for(let i = 0; i < productos.length; i++){
            if(productos[i].id == id){
                productos[i].cantidad = 1;
                carrito.push(productos[i]);
                alert(`${productos[i].nombre} fue añadido al carrito`)
            }
        }
    }

    console.log(carrito)
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

let barraHamburguesas = document.querySelector("#barra-busqueda-ham");
let barraBebidas = document.querySelector("#barra-busqueda-beb");
let barraTragos = document.querySelector("#barra-busqueda-tra");

function buscarProductoBarra(listaProductos, ulHTML, nombreProducto, barraBusqueda){
    barraBusqueda.addEventListener("input", function(){
        let texto = barraBusqueda.value;
        let productoFiltrado = listaProductos.filter((producto)=>{
            return producto.nombre.toLowerCase().includes(texto.toLowerCase())
        })
        mostrarProducto(ulHTML, nombreProducto, productoFiltrado);
    })
}


let ordenarHambuguesas = document.querySelector("#btn-ordenar-asc-ham");
let ordenarBebidas = document.querySelector("#btn-ordenar-asc-beb");
let ordenarTragos = document.querySelector("#btn-ordenar-asc-tra");

function ordenarMenorMayor(boton, listaProductos, ulHTML, nombreProducto){
    boton.addEventListener("click", function(){
        listaProductos.sort(function(a,b){
            return a.precio - b.precio;
        });
        mostrarProducto(ulHTML, nombreProducto, listaProductos)
    });
}


function init(){
    mostrarProducto(listaHamburguesas, "hamburguesa", hamburguesas);
    mostrarProducto(listaBebidas, "bebida", bebidas);
    mostrarProducto(listaTragos, "tragos", tragos);
    buscarProductoBarra(hamburguesas, listaHamburguesas, "hamburguesa", barraHamburguesas);
    buscarProductoBarra(bebidas, listaBebidas, "bebida", barraBebidas);
    buscarProductoBarra(tragos, listaTragos, "tragos", barraTragos);
    ordenarMenorMayor(ordenarHambuguesas, hamburguesas, listaHamburguesas, "hamburguesa");
    ordenarMenorMayor(ordenarBebidas, bebidas, listaBebidas, "bebida");
    ordenarMenorMayor(ordenarTragos, tragos, listaTragos, "tragos");


}

init()







