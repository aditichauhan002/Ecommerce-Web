    let allProducts = [];
    let cart = [];

    function initStore() {
      loadProducts();
      loadCategories();
    }

    function loadProducts(category = "All") {
      document.getElementById("catalog").innerHTML = "";
      fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
          allProducts = data;
          let filtered = category === "All" ? data : data.filter(p => p.category === category);

          for (let item of filtered) {
            let div = document.createElement("div");
            div.className = "card m-2 p-2";
            div.style.width = "230px";

            div.innerHTML = `
              <img src="${item.image}" height="180" class="card-img-top p-2">
              <div class="card-body" style="height: 180px; overflow: hidden;">
                <h6 class="text-truncate">${item.title}</h6>
                <p class="text-muted">$${item.price}</p>
                <span class="bi bi-star-fill text-warning"></span> ${item.rating.rate} (${item.rating.count})
              </div>
              <div class="card-footer text-center">
                <button class="btn btn-sm btn-danger w-100" onclick="addToCart(${item.id})">
                  <i class="bi bi-cart4"></i> Add to Cart
                </button>
              </div>
            `;
            document.getElementById("catalog").appendChild(div);
          }
        });
    }

    function loadCategories() {
      fetch("https://fakestoreapi.com/products/categories")
        .then(res => res.json())
        .then(data => {
          data.unshift("All");
          let select = document.getElementById("categorySelect");

          for (let item of data) {
            let option = document.createElement("option");
            option.text = item.toUpperCase();
            option.value = item;
            select.appendChild(option);
          }

          select.addEventListener("change", function () {
            loadProducts(this.value);
          });
        });
    }

    function addToCart(id) {
      let product = allProducts.find(p => p.id === id);
      let existing = cart.find(p => p.id === id);

      if (existing) {
        existing.qty++;
      } else {
        cart.push({ ...product, qty: 1 });
      }

      updateCartUI();
    }

    function updateCartUI() {
      document.getElementById("cartCount").innerText = cart.reduce((sum, p) => sum + p.qty, 0);
    }

    function showCart() {
      document.getElementById("main-page").style.display = "none";
      document.getElementById("cart-page").style.display = "block";

      let cartTable = document.getElementById("cartTable");
      cartTable.innerHTML = "";
      let grandTotal = 0;

      for (let item of cart) {
        let row = `<tr>
          <td>${item.title}</td>
          <td>$${item.price}</td>
          <td>${item.qty}</td>
          <td>$${(item.price * item.qty).toFixed(2)}</td>
          <td><button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})">X</button></td>
        </tr>`;
        cartTable.innerHTML += row;
        grandTotal += item.price * item.qty;
      }

      document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      showCart();
      updateCartUI();
    }

    function backToStore() {
      document.getElementById("main-page").style.display = "block";
      document.getElementById("cart-page").style.display = "none";
    }

    function toggleCartPanel() {
  document.getElementById("cartPanel").classList.toggle("active");
  showCart(); // update cart UI every time
}
