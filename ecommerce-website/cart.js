const CART_STORAGE_KEY = "cart";


// convert product into cart format
function normalizeCartItem(product, quantity = 1){

    return {
        id: product.id || product.name,
        name: product.name,
        price: Number(product.price),
        image: product.image || product.images?.[0],
        quantity: Number(quantity)
    };

}


// get cart
function getCartItems(){

    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];

}


// save cart and update count
function saveCartItems(cart){

    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );

    updateCartCount();

}



// ADD TO CART BUTTON
function addToCart(product){

    let cart = getCartItems();


    let item = normalizeCartItem(product,1);


    let existing = cart.find(
        p => p.id === item.id
    );


    if(existing){

        existing.quantity += 1;

    }
    else{

        cart.push(item);

    }


    saveCartItems(cart);


    // go cart page after adding
    window.location.href = "cart.html";

}



// CART COUNT
function updateCartCount(){

    let cart = getCartItems();


    let count = cart.reduce(
        (total,item)=> total + item.quantity,
        0
    );


    document.querySelectorAll("#cart-count")
    .forEach(element=>{

        element.innerHTML = count;

    });

}



// LOAD COUNT EVERY PAGE
document.addEventListener(
"DOMContentLoaded",
()=>{

    updateCartCount();

});