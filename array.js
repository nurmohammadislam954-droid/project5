// step:our product introduce
const products=[
    {id:1, name:"Laptop", price:55000 ,category:"Electronics " ,image:"laptop.jpg" },
    {id:2, name:"mobile", price:5000 ,category:"Electronics" ,image:"mobile.jpg" },
    {id:3, name:"headphone", price:550 ,category:"Electronics" ,image:"headphone.jpg" },
    {id:4, name:"freze", price:25000 ,category:"Accessories" ,image:"freze.jpg" },
    {id:5, name:"chair", price:5500 ,category:"Accessories" ,image:"chair.jpg" },
    {id:6, name:"keyboard", price:800 ,category:"Electronics" ,image:"nur.jpg" },




    




];
// this array holds whatever their user add card so far
let cart=[];
// this array holds whatever the products visible on their screen
let displayedProducts=products;
// step2:Grab the html element we need to controls
const productContainer=document.getElementById('product-container');
const  cartCount=document.getElementById('cartCount');
const searchInput=document.getElementById('searchInput');
const cartContainer=document.getElementById('cart-container');
const totalPrice=document.getElementById('totalPrice');
const lowToHighBtn=document.getElementById('lowToHigh');
const highToLowBtn=document.getElementById('highToLow');
const categoryFilter=document.getElementById('category-Filter');


// step3:show product on the page
function renderProducts(items){
    // clear out whatever shown before
    productContainer.innerHTML="";
    
    // if there is nothing to show,tell the user and stop here
    if(items.length===0){
        productContainer.innerHTML="<p>No products found </p>";
        return;
    }
//loop through every product one at  time
for(let i=0;i<items.length;i++){
    const product=items[i];
    // make a new box div for one products
    const card=document.createElement("div");
    card.classList.add("card")
    // fill the box with product information and name
    card.innerHTML=
    '<img class="card-img" src="'+product.image+' " alt=" ' +product.name+'">'+
    '<h3>'+product.name+'</h3>'+
    '<p>Price:'+product.price+'</p>'+
    '<p>Category:'+product.category+'</p>'+
    '<button onclick="addToCart('+product.id+')">Add to cart </button>';
    // Put the finish box onto the page
    productContainer.appendChild(card);

}
    
}
//step 4:Add a product to the cart
function addToCart(id){
    // search "products" for the id one who matches
    let selectedProduct=null;
    for(let i=0;i<products.length;i++){
        if(products[i].id===id){
            selectedProduct=products[i];
        }
    }
    //if we find it add to the cart and refresh it for display
    if(selectedProduct!==null){
        cart.push(selectedProduct);
        updateCart();

    }
}
//step5:Remove a product from the cart
function removeFromCart(id){
    // find where this product is inside the cart array
    let indexToRemove=-1;
    for(let i=0; i<cart.length;i++){
        if(cart[i].id===id){
            indexToRemove=i;
        }
    }
    // if we found it just remove one items
    if(indexToRemove !==-1){
        cart.splice(indexToRemove,1);
        updateCart();
    }
}
// step 6:Refresh what the cart looks like
function updateCart(){
    cartContainer.innerHTML=" ";
    for(let i=0; i<cart.length;i++){
        const item=cart[i];
        const row=document.createElement("div");
        row.classList.add("card-item");
        row.innerHTML=
        '<span>'+item.name+'-'+item.price+'</span>'+
        '<button class="remove-btn" onclick="removeFromCart('+item.id+')">Remove</button>';
        cartContainer.appendChild(row);
    }
    // update the number inside "cart' X' "
    cartCount.textContent=cart.length;
    let total=0;
    for(let i=0; i<cart.length;i++){
        total=total+cart[i].price
    }
    totalPrice.textContent=total;



}
// step 7:search box
searchInput.addEventListener("input",function(){
    const searchValue=searchInput.value.toLowerCase();
    // key only the products whose name contains what was typed

    displayedProducts=[];
    for(let i=0;i<products.length;i++){
        const productName=products[i].name .toLowerCase();
        if(productName.includes(searchValue)){
            displayedProducts.push(products[i]);

        }
    }
    renderProducts(displayedProducts);


});
// step 8: sort button
lowToHighBtn.addEventListener("click",function(){
    displayedProducts.sort(function(a,b){
        return a.price-b.price;
    });
    renderProducts(displayedProducts);

});
highToLowBtn.addEventListener("click",function(){
    displayedProducts.sort(function(a,b){
        return b.price-a.price;
    });
    renderProducts(displayedProducts);

});
// step 9.category dropdown
categoryFilter.addEventListener("change",function(){
    const selectedCategory=categoryFilter.value;
    if(selectedCategory=="all"){
        displayedProducts=products;
    }else{
        displayedProducts=[];
        for(let i=0;i<products.length;i++){
            if(products[i].category===selectedCategory){
                displayedProducts.push(products[i])
            }
        }
    }
    renderProducts(displayedProducts);
});
renderProducts(displayedProducts);






