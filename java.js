const buttons = document.querySelectorAll("button");
const cart = document.getElementById("cart");
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
buttons.forEach(button => 
{
    button.addEventListener("click", () => {
        const card = button.parentElement;
        const image = card.querySelector("img").src;
        const name = card.querySelector(".name").textContent;
        const price = card.querySelector(".price").textContent;
        const existingItem = cartItems.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        }
        else {
            cartItems.push({
                image,
                name,
                price,
                quantity: 1
            });
        }
        localStorage.setItem("cart", JSON.stringify(cartItems));
        displayCart();
    });
});
function displayCart(){
    cart.innerHTML="";
    cartItems.forEach(item=>{
        const cartItem=document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML=`
            <img src="${item.image}">

            <div class="info">
                <h3>${item.name}</h3>
                <p>${item.price}</p>
            </div>
            <div class="quantity">
                <button class="minus">-</button>
                <span class="count">${item.quantity}</span>
                <button class="plus">+</button>
            </div>
        `;
        cart.appendChild(cartItem);
        const plus=cartItem.querySelector(".plus");
        const minus=cartItem.querySelector(".minus");
        const count=cartItem.querySelector(".count");
        plus.addEventListener("click",()=>{
            item.quantity++;
            count.textContent=item.quantity;
            localStorage.setItem("cart",JSON.stringify(cartItems));
        });
        minus.addEventListener("click",()=>{
            item.quantity--;
            if(item.quantity===0){
                cartItems=cartItems.filter(i=>i.name!==item.name);
            }
            localStorage.setItem("cart",JSON.stringify(cartItems));
            displayCart();
        });
    });
}
displayCart();