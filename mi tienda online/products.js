// Base de datos de productos
const products = [
    {
        id: 1,
        name: "MacBook Pro 14\"",
        price: 2800000,
        originalPrice: 3500000,
        category: "laptop",
        // image: "https://via.placeholder.com/300x200/007bff/ffffff?text=MacBook+Pro",
        image: "macbook.jpg",
        description: "Laptop profesional con chip M2 Pro, perfecta para desarrollo y diseño.",
        stock: 15,
        featured: true
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        price: 2500000,
        originalPrice: 3800000,
        category: "smartphone",
        image: "OIP.webp",
        description: "El smartphone más avanzado con cámara profesional y chip A17 Pro.",
        stock: 25,
        featured: true
    },
    {
        id: 3,
        name: "Televisor Hitv Smart TV",
        price: 1800000,
        originalPrice: 2500000,
        category: "smartphone",
        image: "Tv.avif",
        description: "43 Pulgadas Televisión 4K Ultra HD LED TV Televisión 43 55 65 70 85 Pulgadas Televisor.",
        stock: 12,
        featured: false
    },
    {
        id: 4,
        name: "Samsung Galaxy S25",
        price: 4500000,
        originalPrice: 5800000,
        category: "smartphone",
        image: "S25.jpg",
        description: "Smartphone Android con cámara de 200MP y pantalla Dynamic AMOLED.",
        stock: 30,
        featured: true
    },
    {
        id: 5,
        name: "AirPods Pro 2",
        price: 500000,
        originalPrice: 700000,
        category: "accesorio",
        image: "airpods 2.jpg",
        description: "Auriculares inalámbricos con cancelación activa de ruido.",
        stock: 50,
        featured: false
    },
    {
        id: 6,
        name: "iPad Air 5",
        price: 1200000,
        originalPrice: 1700000,
        category: "accesorio",
        image: "ipad air 5.jpg",
        description: "Tablet versátil con chip M1 y compatibilidad con Apple Pencil.",
        stock: 20,
        featured: true
    },
    {
        id: 7,
        name: "Gaming Mouse RGB",
        price: 20000,
        originalPrice: 35000,
        category: "accesorio",
        image: "mouse rgb.jpg",
        description: "Mouse gaming con sensor óptico de alta precisión y iluminación RGB.",
        stock: 40,
        featured: false
    },
    {
        id: 8,
        name: "Mechanical Keyboard",
        price: 70000,
        originalPrice: 90000,
        category: "accesorio",
        image: "keyboard.jpg",
        description: "Teclado mecánico con switches Cherry MX y retroiluminación.",
        stock: 25,
        featured: false
    },
    {
        id: 9,
        name: "HP Pavilion 15",
        price: 2400000,
        originalPrice: 2800000,
        category: "laptop",
        image: "HP-Pavilion.jpg",
        description: "Laptop para uso diario con procesador AMD Ryzen 5 y 8GB RAM.",
        stock: 18,
        featured: false
    },
    {
        id: 10,
        name: "Google Pixel 8",
        price: 3500000,
        originalPrice: 4800000,
        category: "smartphone",
        image: "pixel 8.jpg",
        description: "Smartphone con la mejor cámara computacional y Android puro.",
        stock: 22,
        featured: false
    }
];

// Función para obtener todos los productos
function getAllProducts() {
    return products;
}

// Función para obtener productos destacados
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Función para obtener un producto por ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Función para filtrar productos
function filterProducts(category = '', priceRange = '', searchTerm = '') {
    let filteredProducts = products;

    // Filtrar por categoría
    if (category) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === category
        );
    }

    // Filtrar por rango de precio
    if (priceRange) {
        filteredProducts = filteredProducts.filter(product => {
            const price = product.price;
            switch (priceRange) {
                case '0-500':
                    return price >= 0 && price <= 500;
                case '500-1000':
                    return price > 500 && price <= 1000;
                case '1000+':
                    return price > 1000;
                default:
                    return true;
            }
        });
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(term) ||
            product.description.toLowerCase().includes(term)
        );
    }

    return filteredProducts;
}

// Función para crear HTML de tarjeta de producto
function createProductCard(product) {
    const discountPercentage = product.originalPrice ? 
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text flex-grow-1">${product.description}</p>
                    <div class="price-section mb-3">
                        <span class="price">$${product.price}</span>
                        ${product.originalPrice ? `<span class="original-price ms-2">$${product.originalPrice}</span>` : ''}
                        ${discountPercentage > 0 ? `<span class="badge bg-danger ms-2">${discountPercentage}% OFF</span>` : ''}
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">Stock: ${product.stock}</small>
                        <button class="btn btn-primary" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-1"></i>Agregar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Función para renderizar productos en el grid
function renderProducts(productsToRender, containerId = 'productsGrid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productsToRender.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    No se encontraron productos que coincidan con los filtros seleccionados.
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
}

// Función para renderizar productos destacados
function renderFeaturedProducts() {
    const featuredProducts = getFeaturedProducts().slice(0, 3); // Solo mostrar 3 productos destacados
    renderProducts(featuredProducts, 'featuredProducts');
}