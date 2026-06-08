function obtenerCarrito() {
    let carrito = [];
    let carritoJSON = localStorage.getItem("carrito");
    if(carritoJSON != null){
        carrito = JSON.parse(carritoJSON);
    }
    return carrito;
}

function cargarProductosCarrito(carrito){
    let tabla = document.getElementById("tabla-carrito");
    let string =`
                <tr class="fila-header-carrito">
                    <td class="celda-header-tabla-carrito">Nombre del producto</td>
                    <td class="celda-header-tabla-carrito">Cantidad</td>
                    <td class="celda-header-tabla-carrito">Precio unitario</td>
                    <td class="celda-header-tabla-carrito">Acciones</td>
                </tr>
                `;
                
    for(let i = 0; i < carrito.length; i++){
        if(carrito[i].cantidad >= 1){
        string +=`
                <tr class="fila-carrito">
                    <td class="celda-tabla-carrito">${carrito[i].nombre}</td>
                    <td class="celda-tabla-carrito">${carrito[i].cantidad}</td>
                    <td class="celda-tabla-carrito">${carrito[i].precio}</td>
                    <td> <button class="btn-sumar-carrito">+</button><button class="btn-restar-carrito">-</button></td>
                </tr>
                `
        }
    }
    tabla.innerHTML = string;
    sumarCarrito(carrito);
    restarCarrito(carrito);
    totalFinal(carrito)
}

function sumarCarrito(carrito){
    let botonSumar = document.querySelectorAll(".btn-sumar-carrito");
    for(let i = 0; i < botonSumar.length; i++){
        botonSumar[i].addEventListener("click", function(){
            carrito[i].cantidad++;
            localStorage.setItem("carrito",JSON.stringify(carrito)
            );
            cargarProductosCarrito(carrito);
        });
    }
}

function restarCarrito(carrito){
    let botonRestar = document.querySelectorAll(".btn-restar-carrito");
    
    for(let i = 0; i < botonRestar.length; i++){
        botonRestar[i].addEventListener("click", function(){
            if(carrito[i].cantidad == 1){
                let respuesta = confirm(`Esta seguro de eliminar ${carrito[i].nombre} del carrito?`)
                if(respuesta){
                    carrito.splice(i, 1)
                    localStorage.setItem("carrito",JSON.stringify(carrito)
                    );
                cargarProductosCarrito(carrito);
                }
                
            }
            else{
                carrito[i].cantidad--;
                localStorage.setItem("carrito",JSON.stringify(carrito)
                );
                cargarProductosCarrito(carrito);
            }
        });
    }
}

function limpiarCarrito() {
    let limpiarCarrito = document.querySelector(".btn-limpiar-carrito");
    limpiarCarrito.addEventListener("click", function(){
        localStorage.removeItem("carrito")
        carrito = [];
        cargarProductosCarrito([]);

    })
}

function totalFinal(carrito){
    let total = document.getElementById("valor-final");
    let string ="";
    let precioTotal = 0;
    for(let i = 0; i < carrito.length; i++){
        precioTotal += carrito[i].precio * carrito[i].cantidad;
    }
    total.innerHTML = `El valor final a pagar es de: $${precioTotal}`
}

function init(){
    let carrito = obtenerCarrito();
    cargarProductosCarrito(carrito);
    limpiarCarrito();
}

init();
