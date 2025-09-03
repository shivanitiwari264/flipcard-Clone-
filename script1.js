document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();

  // Add product form handling
  const addForm = document.getElementById('addForm');
  if (addForm) {
    addForm.addEventListener('submit', e => {
      e.preventDefault();

      const formData = new URLSearchParams(new FormData(addForm)).toString();

      fetch('add_product.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData
      }).then(() => {
        addForm.reset();
        fetchProducts();
      });
    });
  }
});

function fetchProducts() {
  fetch('fetch_products.php')
    .then(res => res.json())
    .then(data => {
      const productContainer = document.querySelector('.products');
      productContainer.innerHTML = ''; // Clear existing

      data.forEach(p => {
        productContainer.innerHTML += `
          <div class="product-card">
            <img src="${p.image}" alt="${p.name}" />
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="deleteProduct(${p.id})">Delete</button>
          </div>
        `;
      });
    });
}

function deleteProduct(id) {
  fetch('delete_product.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `id=${id}`
  }).then(() => fetchProducts());
}
