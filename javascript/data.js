// products fetch
fetch("products.json")
.then(respons=>respons.json())
.then(data=>{
    let products = document.querySelector(".products");
    let electroiceEl = document.querySelector(".electroice");
    let Appliances = document.querySelector(".Appliances");
    let mobiles = document.querySelector(".mobiles");
    data.forEach(product => {
        if (products){
            let cart = JSON.parse(localStorage.getItem("item")) || [];
            let loveItems = JSON.parse(localStorage.getItem("love-items")) || [];
            if (product.old_price){
                let discount = Math.floor((product.old_price - product.price) / product.old_price * 100);
                let condition = cart.some(cartItem=> cartItem.id == product.id);
                let conditionLove = loveItems.some(productLove=> product.id == productLove.id);
                let stars = [];
                for (let i = 0; i < product.stars; i++){
                    stars += `<i class="fas fa-star"></i>`;
                }
                products.innerHTML += `
                    <div class="swiper-slide product">
                        <span class="sale">${discount}%</span>
                        <div class="img-product">
                            <a href="">
                                <img src="${product.img}" alt="">
                            </a>
                        </div>
                        <div class="stars">${stars}</div>
                        <p class="name"><a href="">${product.name}</a></p>
                        <div class="price-product">
                            <p><span>${product.price}$</span></p>
                            <p class="old-price">${product.old_price}$</p>
                        </div>
                        <div class="icons">
                            <span class="btn btn-add-cart ${condition? 'active' : ''}" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i> ${condition? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="love ${conditionLove ? "active" : ""}" data-id="${product.id}">
                                <i class="far fa-heart"></i>
                            </span>
                        </div>
                    </div>
                `
            };
        }
    });
    data.forEach(product =>{
        if (electroiceEl){
            let cart = JSON.parse(localStorage.getItem("item")) || [];
            let loveItems = JSON.parse(localStorage.getItem("love-items")) || [];
            if (product.catetory === "electronics"){
                let stars = [];
                let condition = cart.some(cartItem=> cartItem.id == product.id);
                let conditionLove = loveItems.some(productLove=> product.id == productLove.id);
                for (let i = 0; i < product.stars; i++){
                    stars += `<i class="fas fa-star"></i>`;
                }
                electroiceEl.innerHTML += `
                    <div class="swiper-slide product">
                        ${product.old_price? `<span class="sale">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>`: ""}  
                        <div class="img-product">
                            <a href="">
                                <img src="${product.img}" alt="">
                            </a>
                        </div>
                        <div class="stars">${stars}</div>
                        <p class="name"><a href="">${product.name}</a></p>
                        <div class="price-product">
                            <p><span>${product.price}$</span></p>
                            ${product.old_price? `<p class="old-price">${product.old_price}$</p>`: ""}
                        </div>
                        <div class="icons">
                            <span class="btn btn-add-cart ${condition? 'active':''}" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i> ${condition? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="love ${conditionLove ? "active" : ""}" data-id="${product.id}">
                                <i class="far fa-heart"></i>
                            </span>
                        </div>
                    </div>
                `
            }
        }
    })
    data.forEach(product =>{
        let cart = JSON.parse(localStorage.getItem("item")) || [];
        let loveItems = JSON.parse(localStorage.getItem("love-items")) || [];
        if (Appliances){
            if (product.catetory === "appliances"){
                let stars = [];
                let condition = cart.some(cartItem=> cartItem.id == product.id);
                let conditionLove = loveItems.some(productLove=> product.id == productLove.id);
                for (let i = 0; i < product.stars; i++){
                    stars += `<i class="fas fa-star"></i>`;
                }
                Appliances.innerHTML += `
                    <div class="swiper-slide product">
                        ${product.old_price? `<span class="sale">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>`: ""}  
                        <div class="img-product">
                            <a href="">
                                <img src="${product.img}" alt="">
                            </a>
                        </div>
                        <div class="stars">${stars}</div>
                        <p class="name"><a href="">${product.name}</a></p>
                        <div class="price-product">
                            <p><span>${product.price}$</span></p>
                            ${product.old_price? `<p class="old-price">${product.old_price}$</p>`: ""}
                        </div>
                        <div class="icons">
                            <span class="btn btn-add-cart ${condition? 'active':''}" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i> ${condition? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="love ${conditionLove ? "active" : ""}" data-id="${product.id}">
                                <i class="far fa-heart"></i>
                            </span>
                        </div>
                    </div>
                `
            }
        }
    })
    data.forEach(product =>{
        let cart = JSON.parse(localStorage.getItem("item")) || [];
        let loveItems = JSON.parse(localStorage.getItem("love-items")) || [];
        if (mobiles){
            if (product.catetory === "mobiles"){
                let condition = cart.some(cartItem=> cartItem.id == product.id);
                let conditionLove = loveItems.some(productLove=> product.id == productLove.id);
                let stars = [];
                for (let i = 0; i < product.stars; i++){
                    stars += `<i class="fas fa-star"></i>`;
                }
                mobiles.innerHTML += `
                    <div class="swiper-slide product">
                        ${product.old_price? `<span class="sale">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>`: ""} 
                        <div class="img-product">
                            <a href="">
                                <img src="${product.img}" alt="">
                            </a>
                        </div>
                        <div class="stars">${stars}</div>
                        <p class="name"><a href="">${product.name}</a></p>
                        <div class="price-product">
                            <p><span>${product.price}$</span></p>
                            ${product.old_price? `<p class="old-price">${product.old_price}$</p>`: ""}
                        </div>
                        <div class="icons">
                            <span class="btn btn-add-cart ${condition? 'active':''}" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i> ${condition? 'item in cart' : 'add to cart'}
                            </span>
                            <span class="love ${conditionLove ? "active" : ""}" data-id="${product.id}">
                                <i class="far fa-heart"></i>
                            </span>
                        </div>
                    </div>
                `
            }
        }
    })
})