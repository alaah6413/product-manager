let nameInput = document.getElementById("inputProduct");
let price = document.getElementById("priceProduct");
let button = document.getElementById("addProduct");
let message = document.getElementById("message");
let list = document.getElementById("productList");
let searchInput = document.getElementById("searchProduct");
let totalProducts = document.getElementById("totalProducts");

let products = JSON.parse(localStorage.getItem("products")) || [];

updateTotal();
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));  
}

searchInput.addEventListener("input", function () {
    let searchText = searchInput.value.trim().toLowerCase();
    let filteredProducts = products.filter(function (product) {
        return product.name.toLowerCase().includes(searchText);
       
    });

     list.innerHTML = "";

     filteredProducts.forEach(function (product) {
        displayProduct(product);
        
     });
    
});

function updateTotal () {
    totalProducts.textContent = `Total Products: ${products.length}`;
    
}

function displayProduct(product) {
    let newItem = document.createElement("li");
    newItem.textContent = `${product.name} - ${product.price} SEK`;
    list.appendChild(newItem);
     let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    newItem.appendChild(deleteButton);
    deleteButton.addEventListener("click", function () {
        let index = products.indexOf(product);
        if (index !== -1) {
            products.splice(index,1);
            saveProducts();
            newItem.remove();
            updateTotal();
            
        }
        console.log(products);
        
        
    });
    
    
}
products.forEach(function (product) {
     displayProduct(product)
    
});

nameInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        price.focus();
        
    }
    
});

price.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {

        event.preventDefault();
        button.focus();
    }
    
});

button.addEventListener("click", function () {
    let productName = nameInput.value.trim();
    let productPrice = Number(price.value.trim());

    if (productName === "" || price.value.trim()=== "") {
        message.textContent = "Pleace enter product name and price";
        message.style.color = "red";
        return;
    }
    
    if (productPrice <= 0 || Number.isNaN(productPrice)) {
        message.textContent = "Please enter a valid price";
        message.style.color = "red";
        return;
    }

    if (productPrice > 10000) {
        message.textContent = "Price cannot exceed 10000"
        message.style.color = "red";
        return;
    }

    let exists = products.some(function (product) {
        return product.name.toLowerCase() === productName.toLowerCase();
        
    });
    if (exists) {
        message.textContent = "This product already exists";
        message.style.color = "red";
        return;
    }

    let newProduct = {
        name: productName,
        price: productPrice
    };
    products.push(newProduct);
    saveProducts();
    displayProduct(newProduct);
    updateTotal();
   
    nameInput.value = "";
    price.value = "";
    message.textContent = "";
    nameInput.focus();    
    
});

//Feature: Edit product
//project uploaded successfully to GitHub
