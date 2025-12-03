let category_nav_list = document.querySelector(".category-nav-list");


function openCategoryList(){
  category_nav_list.classList.toggle("active");
}

let nav_links = document.querySelector('.nav-links');
function openMenu(){
  nav_links.classList.toggle('active');
}

let cart  = document.querySelector('.cart');

function openCart(){
  cart.classList.toggle("active");
}


fetch('products.json')
.then(response => response.json())
.then(data=>{
  const addToCartButtons = document.querySelectorAll('.btn-add-cart');
  
  addToCartButtons.forEach(button => {
    button.addEventListener('click', (event)=>{
      const productId = event.target.getAttribute("data-id");
      
      const selectedProduct = data.find(product => product.id == productId);
      addToCart(selectedProduct);
      const allMAtchingButton = document.querySelectorAll(`.btn-add-cart[data-id="${productId}"]`);

      allMAtchingButton.forEach(btn =>{
        btn.classList.add("active");
        btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item in cart`
      })
    })
  })

})


function addToCart(product){
  
  let cart = JSON.parse(localStorage.getItem('cart'))||[];
  cart.push({...product , quantity:1});
  localStorage.setItem('cart',JSON.stringify(cart));

  updateCart();
}


function updateCart(){
const cartItemsContainer = document.getElementById('cart-items');
const cart = JSON.parse(localStorage.getItem('cart'))||[];
const checkout_items = document.getElementById('checkout_items');

 let items_input = document.getElementById("items");
  let total_price_input = document.getElementById("total_price");
  let count_items_input = document.getElementById("count_items");
if (checkout_items){
  checkout_items.innerHTML ="";

 

  items_input.value = "";
  total_price_input.value = "";
  count_items_input.value = "";
}

let total_price = 0;
let totalCount = 0;


cartItemsContainer.innerHTML = "";
cart.forEach((item, index ) =>{
let total_price_item = item.price * item.quantity;
total_price += total_price_item;
totalCount += item.quantity;


//checkout input

if(checkout_items){
items_input.value += item.name + " --- " + "price : "+total_price_item + " --- " + "count : " + item.quantity + "\n" 
total_price_input.value = total_price +20;
count_items_input.value = totalCount;
}



  
  cartItemsContainer.innerHTML += `
  <div class="item_cart">
                    <img src="${item.img}" alt="">
                    <div class="content">
                        <h4>${item.name}</h4>
                        <p class="price_cart">$${total_price_item}</p>
                        
                        <div class="quantity-control">
                            <button class="decrease_quantity" data-index=${index}>-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="increase_quantity" data-index=${index}>+</button>

                        </div>

                    </div>
                    <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
                 </div>
            
  `


  if (checkout_items){
    checkout_items.innerHTML += `
    
                        <div class="item_cart">
                          <div class="image_name">
                              <img src="${item.img}" alt="">
                              <div class="content">
                                <h4>${item.name}</h4>
                                <p class="price_cart">$${total_price_item}</p>
                                <div class="quantity_control">
                                <button class="decrease_quantity" data-index=${index}>-</button>
                                <span class="quantity">${item.quantity}</span>
                              <button class="increase_quantity" data-index=${index}>+</button>
                                </div>
                              </div>
                          </div>

                          <button class="delete_item"  data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
                        </div>
    `
  }

} )

const priceCartTotal = document.querySelector('.price_cart_total');
const countItemCart = document.querySelector('.count_item_cart');
const countItemHeader = document.querySelector('.count-item-header');

priceCartTotal.innerHTML = `$${total_price}`
countItemCart.innerHTML = totalCount;
countItemHeader.innerHTML = totalCount;

if (checkout_items){
  const subtotal_checkout = document.querySelector('.subtotal_checkout');
  const total_checkout = document.querySelector('.total_checkout');

  subtotal_checkout.innerHTML = `$${total_price}` ;
  total_checkout.innerHTML = `$${total_price + 20}` ;


}


const increaseButtons = document.querySelectorAll(".increase_quantity");
const decreaseButtons = document.querySelectorAll(".decrease_quantity");

increaseButtons.forEach(button =>{
  button.addEventListener('click' , (event)=>{
    const itemIndex = event.target.getAttribute('data-index');
    increaseQuantity(itemIndex);
  })
})


decreaseButtons.forEach(button =>{
  button.addEventListener('click' , (event)=>{
    const itemIndex = event.target.getAttribute('data-index');
    decreaseQuantity(itemIndex);
  })
})









const deleteButtons = document.querySelectorAll(".delete_item");
deleteButtons.forEach(button =>{
  button.addEventListener('click' , (event) => {
       const itemIndex = event.target.closest("button").getAttribute('data-index');
       removeFromCart(itemIndex);
  })
})

}


function increaseQuantity(index){
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].quantity += 1;
  localStorage.setItem('cart' , JSON.stringify(cart));
  updateCart();
}


function decreaseQuantity(index){
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  if(cart[index].quantity > 1){
cart[index].quantity -= 1;
  }
  
  localStorage.setItem('cart' , JSON.stringify(cart));
  updateCart();
}





function removeFromCart(index){
   const cart = JSON.parse(localStorage.getItem('cart'))||[];
   const removeProduct = cart.splice(index , 1)[0];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    updateButtonsState(removeProduct.id);
} 


function updateButtonsState(productId){
  const allMatchingButtons = document.querySelectorAll(`.btn-add-cart[data-id="${productId}"]`);
  allMatchingButtons.forEach(button =>{
    button.classList.remove("active");
    button.innerHTML =  `<i class="fa-solid fa-cart-shopping"></i> Add in cart`
  })
}

updateCart();

