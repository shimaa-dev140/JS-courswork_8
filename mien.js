
const cardsContainer = document.querySelector(".cards");
const status = document.querySelector(".status");

let arryProduct = [];

async function allProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Something wrong");
        }

        const data = await response.json();

        arryProduct = data;

        renderProducts(arryProduct);

    } catch (error) {
        console.log(error);
    }
}

allProducts();

function renderProducts(product) {

    cardsContainer.innerHTML = "";

    if (product.length === 0) {
        status.textContent = "No products found";
        return;
    }

    status.textContent = `${product.length} products found`;

    product.forEach(item => {

        cardsContainer.innerHTML += `
        <div class="bg-pink-50 p-3 rounded-xl">

            <div class="relative w-full h-64">

                <img src="${item.image}" alt=""
                     class="w-full h-full object-contain rounded-lg">

                <div class="w-8 h-8 bg-white rounded-full flex justify-center items-center absolute top-3 right-3">
                    <i class="fa-solid fa-heart text-red-600"></i>
                </div>

            </div>

            <div class="flex justify-between items-center pt-2">
                <h2 class="font-bold text-lg line-clamp-1">${item.title}</h2>

                <div class="flex items-center gap-2">
                    <i class="fa-solid fa-star text-pink-700"></i>
                    <p>${item.rating.rate}</p>
                </div>
            </div>

            <p class="text-gray-400 text-sm pb-3">
                ${item.description.slice(0, 80)}...
            </p>

            <div class="flex justify-between items-center pt-3">
                <span class="font-bold text-2xl">
                    $${item.price}
                </span>

                <button class="border border-pink-700 py-2 px-4 rounded-3xl text-pink-400">
                    Add To Cart
                </button>
            </div>

        </div>
        `;
    });
}


