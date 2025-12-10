// start header
// show list btn
let list = document.querySelector(".list");
let btn = document.querySelector(".btn-list");
btn.addEventListener("click", ()=>{
    list.classList.toggle("show");
});
// open mune close
let openMune = document.querySelector(".open-mune");
let closeMune = document.querySelector(".close-mune");
let links = document.querySelector(".links");
openMune.addEventListener("click", ()=>{
    links.classList.add("show");
})
closeMune.addEventListener("click", ()=>{
    links.classList.remove("show");
})
// cart
let cart = document.querySelector(".cart");
let listCart = document.querySelector(".list-cart");
let closeCart = document.querySelector(".close");
let shopMore = document.querySelector(".bg-trans");
let totalCart = document.querySelector(".total-cart");
listCart.addEventListener("click", _=>{
    cart.classList.add("show");
});
closeCart.addEventListener("click", _=>{
    cart.classList.remove("show");
});
shopMore.addEventListener("click", _=>{
    cart.classList.remove("show");
});
// add product to cart
let itemsCart = document.querySelector(".items-cart");
fetch("products.json")
.then(respons=>respons.json())
.then(data=>{
    let btnAddCart = document.querySelectorAll(".btn-add-cart");
    btnAddCart.forEach(btn=>{
        btn.addEventListener("click", _=>{
            let productId = btn.dataset.id;
            let productSelected = data.find(product=> product.id == productId);
            addProToCart(productSelected);
            let btnClicked = document.querySelectorAll(`.btn-add-cart[data-id="${productId}"]`);
            btnClicked.forEach(btn=>{
                btn.classList.add("active");
                btn.innerHTML = `<i class="fas fa-cart-plus"></i>item in cart`;
            })
        });
    })
})
let items;
if (localStorage.getItem("item") !== null){
    items = JSON.parse(localStorage.getItem("item"));
}else{
    items = [];
}
let countCart = document.querySelector(".count-cart");
let countInCart = document.querySelector(".count-in-cart");
function addProToCart(product){
    let item = {
        id: product.id,
        img: product.img,
        name: product.name,
        price: product.price,
        count: 1,
    }
    items.push(item);
    localStorage.setItem("item", JSON.stringify(items));
    updCart();
}
function updCart(){
    itemsCart.innerHTML = '';
    let itemsCheckout = document.getElementById("items-checkout");
    if (itemsCheckout){
        itemsCheckout.innerHTML = '';
    }
    let totalPrice = 0;
    let totalCount = 0;
    items.forEach((product, index)=>{
        let totalPriceItem = (product.price * product.count)
        totalPrice += totalPriceItem;
        totalCount += product.count;
        itemsCart.innerHTML += `
            <div class="item-cart">
                <img src="${product.img}" alt="">
                <div class="content">
                    <h4>${product.name}</h4>
                    <p class="price-item">$${totalPriceItem}</p>
                    <div class="control">
                        <button class="minus" data-index="${index}">-</button>
                        <span class="count-cart">${product.count}</span>
                        <button class="plus" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="delet" data-index="${index}"><i class="fas fa-trash"></i></button>
            </div>
        `
        if (itemsCheckout){
            itemsCheckout.innerHTML += `
                <div class="item">
                    <div class="img-name">
                        <img src="${product.img}" alt="">
                        <div class="content">
                            <h4 class="name">${product.name}</h4>
                            <p class="price-item">$${product.price}</p>
                            <div class="control">
                                <button class="minus" data-index="${index}">-</button>
                                <span class="count-cart">${product.count}</span>
                                <button class="plus" data-index="${index}">+</button>
                            </div>
                        </div>
                    </div>
                    <button class="delet" data-index="${index}"><i class="fas fa-trash"></i></button>
                </div>
            `
        }
    });
    totalCart.innerHTML = `$${totalPrice}`;
    countCart.innerHTML = totalCount;
    countInCart.innerHTML = totalCount;
    if (itemsCheckout){
        let shiping = 20;
        let subtotalCheckout = document.querySelector(".subtotal-checkout");
        let totalCheckout = document.querySelector(".total-checkout");
        subtotalCheckout.innerHTML = `$${totalPrice}`;
        totalCheckout.innerHTML = totalPrice > 0? `$${totalPrice + shiping}` : "$0";
    }
    let minus = document.querySelectorAll(".minus");
    let plus = document.querySelectorAll(".plus");
    minus.forEach(btn=>{
        btn.addEventListener("click", (e)=>{
            let indexBtn = e.target.getAttribute("data-index");
            minusFun(indexBtn);
        });
    });
    plus.forEach(btn=>{
        btn.addEventListener("click", (e)=>{
            let indexBtn = e.target.getAttribute("data-index");
            plusFun(indexBtn);
        });
    });
    let delet = document.querySelectorAll(".delet");
    delet.forEach(button=>{
        button.addEventListener("click", _=>{
            let indexbtn =  button.dataset.index;
            removeCart(indexbtn);
        })        
    })
    
}
function plusFun(index){
    items[index].count += 1;
    localStorage.setItem("item", JSON.stringify(items))
    updCart();
}
function minusFun(index){
    if (items[index].count > 1){
        items[index].count -= 1;
        localStorage.setItem("item", JSON.stringify(items));
        updCart();
    }
}
function removeCart(index){
    const array = items.splice(index, 1)[0];
    localStorage.setItem("item", JSON.stringify(items));
    updCart();
    updBtns(array.id);
    countCart.innerHTML = items.length;
    countInCart.innerHTML = items.length;
}
function updBtns(productId){
    const btnClicked = document.querySelectorAll(`.btn-add-cart[data-id="${productId}"]`);
    btnClicked.forEach(btn=>{
        btn.classList.remove("active");
        btn.innerHTML = `<i class="fas fa-cart-plus"></i>add to cart`;
    })
}
updCart();
// start love
let iconLove = document.querySelector(".icon-love");
let love = document.querySelector(".love-section");
let closeLove = document.querySelector(".love-section .close");
let shopMoreLove = document.querySelector(".love-section .shop-more");
iconLove.addEventListener("click", _=>{
    love.classList.add("show")
})
closeLove.addEventListener("click", _=>{
    love.classList.remove("show")
})
shopMoreLove.addEventListener("click", _=>{
    love.classList.remove("show")
})
fetch("products.json")
.then(respons=>respons.json())
.then(data=>{
    let lovebtn = document.querySelectorAll(".love");
    lovebtn.forEach(btn=>{
        btn.addEventListener("click", _=>{
            let productIdClicked = btn.getAttribute("data-id");
            let productSelected = data.find(product=> product.id == productIdClicked);
            addProTOLove(productSelected);
            let btnClicked = document.querySelectorAll(`.love[data-id="${productIdClicked}"]`);
            btnClicked.forEach(btnC=>{
                btnC.classList.toggle("active");
            })
        })
    })
})
let itemsLove;
if (localStorage.getItem("love-items") !== null){
    itemsLove = JSON.parse(localStorage.getItem("love-items"));
}else{
    itemsLove = [];
}
let loveItemsEL = document.querySelector(".items-love");
function addProTOLove(productCLicked){
    let itemLove = productCLicked;
    itemsLove.push(itemLove);
    localStorage.setItem("love-items", JSON.stringify(itemsLove));
    updProLoveToPage();
}
function updProLoveToPage(){
    loveItemsEL.innerHTML = '';
    let countInLove = document.querySelector(".count-in-love");
    let countLove = document.querySelector(".count-love");
    countInLove.innerHTML = itemsLove.length;
    countLove.innerHTML = itemsLove.length;
    itemsLove.forEach((product, index)=>{
        loveItemsEL.innerHTML +=`
            <div class="item">
                <img src="${product.img}" alt="">
                <div class="content">
                    <h4>${product.name}</h4>
                    <p class="price-item">$${product.price}</p>
                </div>
                <button class="delet delet-love" data-index="${index}"><i class="fas fa-trash"></i></button>
            </div>
        `
    })
    let deletLove = document.querySelectorAll(".delet-love");
    deletLove.forEach(delet=>{
        delet.addEventListener("click", _=>{
            let deletIndex = delet.dataset.index;
            removeLove(deletIndex);
        })
    })
}
function removeLove(deletIndex){
    let Array = itemsLove.splice(deletIndex, 1)[0];
    localStorage.setItem("love-items", JSON.stringify(itemsLove));
    updProLoveToPage();
    let lovebtn = document.querySelectorAll(`.love[data-id="${Array.id}"]`);
    lovebtn.forEach(btn=>{
        btn.classList.remove("active");
    })
}
updProLoveToPage();
// end love