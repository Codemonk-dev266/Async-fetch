// https://fakestoreapi.com/products

// each product will have
// an Image
// price
// title

const productContainer = document.getElementById("container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const productList = document.getElementById("productList");
const showBtn = document.getElementById("showBtn");
const categorySelect = document.getElementById("categorySelect");
const resetBtn = document.getElementById("reset");

let ProductArray = [];

const fetchProductArray = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    const data = await response.json();

    const firstTen = data.slice(0, 20);
    ProductArray = firstTen;
    loading.classList.add("hidden");

    renderProdutArray(firstTen);
  } catch (error) {
    console.error(error);
    error.classList.remove("hidden");
    loading.classList.add("hidden");
  }
};

const renderProdutArray = (products) => {
  productList.innerHTML = "";

  products.map((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = ` 
     <img src="${product.image}" alt="">
     <h4>${product.title}</h4>
     <span class="cardDetail">
     <p><span class="bold">Amount:</span>$${product.price}</p>
     <p><span class="bold">Rate:</span>${product.rating.rate}</p>
     <p><span class="bold"> No:</span>${product.rating.count}</p></span>
     `;

    productList.appendChild(card);
  });
};

showBtn.addEventListener("click", () => {
  const filtered = ProductArray.filter((product) => product.price > 50);

  renderProdutArray(filtered);
});

categorySelect.addEventListener("change", () => {
  const selectedCategory = categorySelect.value;

  if (selectedCategory === "all") {
    renderProdutArray(ProductArray);
  } else {
    const filtered = ProductArray.filter(
      (product) => product.category == selectedCategory,
    );

    renderProdutArray(filtered);
  }
});

fetchProductArray();

resetBtn.addEventListener("click", () => {
  let selectedCategory = categorySelect.value;
  selectedCategory = "all";
  console.log(selectedCategory);
  renderProdutArray(ProductArray);
});

// add a better UI
// add reset button
//  add a currency for the price
// show the rating
// add a count
// dribble.com
