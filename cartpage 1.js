function displayCartItems(){
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    console.log(cart);
    let cartItems = document.getElementById('cart-items')
    console.log(cartItems);

    let total=0;
    cartItems.innerHTML=cart.map((item,index)=>{
        total+=item.price
        console.log(item,index);
        
        return `
        <div class="cart-items">
            <img src="${item.image}" height=150px width=150px alt="">
            <h3>${item.name}</h3>
            <h4>₹ ${item.price}</h4>
            <button onclick="removeItem(${index})">Remove Item</button>
        </div>
        `
    }).join(" ")

    document.getElementById('total').innerText=`Total Bill is ₹ ${total}/-`
    
}
displayCartItems()

function removeItem(item) {
    let cart=JSON.parse(localStorage.getItem('cart')) || [];
    console.log(cart);
    cart.splice(item, 1);
    localStorage.setItem('cart',JSON.stringify(cart))
    displayCartItems();
}

function clearCart() {
    let ans = confirm("Are You Sure You Want To Clear All Items!");
    if (ans) {
        localStorage.setItem('cart',JSON.stringify([]))
        displayCartItems();
    }
}

function checkOut() {
    alert("Thank you shopping with us. Visit Again ❤️")
    localStorage.setItem('cart',JSON.stringify([]))
    window.location.href=`./homepage 1.html`
}