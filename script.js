const productsContainer = document.getElementById("products");
const totalElement = document.getElementById("total");

const categorySelect = document.querySelectorAll(".selects")[0];
const sortSelect = document.querySelectorAll(".selects")[1];
const searchInput = document.getElementById("inpSearch");

let totalSum = 0;
let allProducts = [];

//////////////////////////////////////////////////
// Загрузка товаров
//////////////////////////////////////////////////

async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    allProducts = data;
    applyFilters();
  } catch (error) {
    console.log("Ошибка:", error);
  }
}

//////////////////////////////////////////////////
// Отображение
//////////////////////////////////////////////////

function displayProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML =
      "<h2 style='color:white;text-align:center;'>No products found</h2>";
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}">
      <h3 class="name-product">${product.title.slice(0, 25)}...</h3>
      <p class="price">$${product.price}</p>
      <button class="buy-btn">Buy</button>
    `;

    card.querySelector(".buy-btn").addEventListener("click", () => {
      addToCart(product.price);
    });

    productsContainer.appendChild(card);
  });
}

//////////////////////////////////////////////////
// Корзина
//////////////////////////////////////////////////

function addToCart(price) {
  totalSum += price;
  totalElement.textContent = totalSum.toFixed(2);
}

//////////////////////////////////////////////////
// Главная логика (фильтр + поиск + сортировка)
//////////////////////////////////////////////////

function applyFilters() {
  let filtered = [...allProducts];

  // Категория
  const categoryValue = categorySelect.value;

  if (categoryValue === "womens") {
    filtered = filtered.filter((p) => p.category === "women's clothing");
  } else if (categoryValue === "mens") {
    filtered = filtered.filter((p) => p.category === "men's clothing");
  } else if (categoryValue === "jewelers") {
    filtered = filtered.filter((p) => p.category === "jewelery");
  } else if (categoryValue === "techno") {
    filtered = filtered.filter((p) => p.category === "electronics");
  }

  // Поиск
  const searchValue = searchInput.value.toLowerCase();

  if (searchValue !== "") {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(searchValue),
    );
  }

  // Сортировка
  const sortValue = sortSelect.value;

  if (sortValue === "expensive") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortValue === "cheap") {
    filtered.sort((a, b) => a.price - b.price);
  }

  displayProducts(filtered);
}

//////////////////////////////////////////////////
// События
//////////////////////////////////////////////////

categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
searchInput.addEventListener("input", applyFilters);

getProducts();
