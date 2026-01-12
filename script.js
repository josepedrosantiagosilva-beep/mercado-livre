
  const botao = document.getElementById("btn-menu");
  const menu = document.getElementById("menu-lateral");

  botao.addEventListener("click", () => {
    menu.classList.toggle("ativo");
  });

 const fechar = document.getElementById("fechar");
  const menun = document.getElementById("menu-lateral");

  fechar.addEventListener("click", () => {
    menun.classList.remove("ativo");
  });

  const products = [
  {
    id: 1,
    title: "Smartphone Samsung Galaxy",
    price: 1499.90,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Notebook Dell Inspiron",
    price: 3599.90,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Fone Bluetooth JBL",
    price: 299.90,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Tênis Nike Air Max",
    price: 399.90,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Fone JBL Bluetooth",
    price: 199.90,
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
  },
  {
    id: 6,
    title: "Cadeira Gamer ThunderX3",
    price: 899.00,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop"
  },
  {
    id: 7,
    title: "Console PlayStation 5",
    price: 3999.99,
    discount: "5% OFF",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop"
  },
  {
    id: 8,
    title: "Apple Watch Series 8",
    price: 2899.00,
    discount: "12% OFF",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop"
  },
  {
    id: 9,
    title: "Tablet Samsung Galaxy Tab",
    price: 2199.90,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop"
  },
  {
    id: 10,
    title: "Câmera Canon EOS Rebel",
    price: 2699.00,
    discount: "8% OFF",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop"
  },
  {
    id: 11,
    title: "Mouse Gamer Logitech",
    price: 249.90,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop"
  },
  {
    id: 12,
    title: "Teclado Mecânico RGB",
    price: 449.90,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop"
  }
];

function formatPrice(price) {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function createProductCard(product){

    return `
       
         <div class="products-card">
            <img src="${product.image}" alt="${product.title}" class="products-image">
            <h3 class="products-title">${product.title}</h3>
            <div class="product-price">R$ ${product.price}</div>
            <div class="product-discount">${product.discount}</div>
         </div>
    `
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = list.map(createProductCard).join('');
}

function searchProducts() {
  const searchValue = document
    .getElementById('searchInput')
    .value
    .toLowerCase();

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchValue)
  );

  renderProducts(filteredProducts);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', searchProducts);
});
