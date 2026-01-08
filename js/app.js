fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        const contenedor = document.getElementById("productos");

        data.forEach(producto => {
            contenedor.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100">
                        <img src="${producto.image}" class="card-img-top" style="height:200px; object-fit:contain;">
                        <div class="card-body">
                            <h5>${producto.title}</h5>
                            <p>$${producto.price}</p>
                        </div>
                    </div>
                </div>
            `;
        });
    })
    .catch(error => console.log("Error:", error));
