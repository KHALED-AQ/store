const productGrid = document.getElementById('products');
const productCount = document.getElementById('product-count');
const formatPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
});

productCount.textContent = products.length;
productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card" style="animation-delay: ${Math.min(index * 35, 350)}ms">
        <div class="product-image-wrap">
            <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy">
            <span class="product-id">NO. ${product.id}</span>
        </div>
        <div class="product-info">
            <div class="product-title-row">
                <h2 class="product-title">${product.title}</h2>
                <span class="product-price">RS ${product.price}</span>
            </div>
            <p class="product-description">${product.description}</p>
        </div>
    </article>
`).join('');
 