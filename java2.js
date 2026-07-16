const cart = document.getElementById("cart");
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
cartItems.forEach(item=>{
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML=`
        <img src="${item.image}">
        <div class="info">
            <h3>${item.name}</h3>
            <p>${item.price}</p>
        </div>
        <div class="quantity">
            <span>${item.quantity}</span>
        </div>
    `;
    cart.appendChild(div);
});