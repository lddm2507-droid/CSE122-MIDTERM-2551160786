// Bài thi CSE122: viết JavaScript tại đây.
const catalog=document.querySelector("#catalog");
const tours=[
    {id:1, name:"Tour Hạ Long 2N1Đ", title:"Du thuyền, tham quan vịnh và hang động", cost:2990000},
    {id:2, name:"Tour Hội An 3N2Đ", title:"Phố cổ làng nghề và ẩm thực đặc sắc", cost:4290000},
    {id:3, name:"Tour Sa Pa 3N2Đ", title:"Ruộng bậc thang, Fansipan và bản làng", cost:4990000},
]

tours.forEach(function(tour){
    const col=document.createElement("div");
    col.className="col";

    const card=document.createElement("article");
    card.className="h-100 shadow-sm";

    col.appendChild(card);
    catalog.appendChild(col);

    const body=document.createElement("div");
    body.className="card-body";
    card.appendChild(body);

    const img=document.createElement("img");
    img.src="assets/images/item-0"+tour.id+".jpg";
    img.className="card-img-top";
    body.appendChild(img);

    const namel=document.createElement("h6");
    namel.className="card-title mt-3";
    namel.textContent=tour.name;
    body.appendChild(namel);
    
    const ti=document.createElement("p");
    ti.className="text-secondary";
    ti.textContent=tour.title;
    body.appendChild(ti);

    const cs=document.createElement("b");
    cs.className="text-secondary";
    cs.textContent=tour.cost.toLocaleString("vi")+"đ";
    body.appendChild(cs);

    const btn=document.createElement("button");
    btn.type="button";
    btn.className="btn btn-primary mt-3 d-block";
    btn.textContent="Thêm vào giỏ hàng";
    btn.addEventListener("click", function(){
        addToCart(tour);
    });
    body.appendChild(btn);
});

const cartCount = document.querySelector("#cart-count");
const cartBody = document.querySelector("#cart-body");
const cartTotal = document.querySelector("#cart-total");
const clearCartBtn = document.querySelector("#clear-cart");

const bookingForm = document.querySelector("#booking-form");
const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const formMessage = document.querySelector("#form-message");

let cart = [];

function formatMoney(amount){
    return amount.toLocaleString("vi-VN") + " đ";
}

function addToCart(tour){
    const existingItem = cart.find(function(item){
        return item.id === tour.id;
    });

    if(existingItem){
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: tour.id,
            name: tour.name,
            cost: tour.cost,
            quantity: 1
        });
    }

    renderCart();
}

function renderCart(){
    cartBody.innerHTML = "";

    if(cart.length === 0){
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.className = "text-center text-muted py-4";
        emptyCell.textContent = "Chưa có tour nào trong giỏ hàng.";
        emptyRow.appendChild(emptyCell);
        cartBody.appendChild(emptyRow);

        cartCount.textContent = "0";
        cartTotal.textContent = "0 đ";
        return;
    }

    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(function(item){
        const lineTotal = item.cost * item.quantity;
        totalQty += item.quantity;
        totalPrice += lineTotal;

        const tr = document.createElement("tr");

        const tdName = document.createElement("td");
        tdName.className = "fw-semibold";
        tdName.textContent = item.name;
        tr.appendChild(tdName);

        const tdCost = document.createElement("td");
        tdCost.textContent = formatMoney(item.cost);
        tr.appendChild(tdCost);

        const tdQty = document.createElement("td");
        tdQty.className = "text-center";
        const qtyWrap = document.createElement("div");
        qtyWrap.className = "d-inline-flex align-items-center gap-2";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "btn btn-outline-secondary btn-sm px-2";
        minusBtn.textContent = "−";
        minusBtn.disabled = item.quantity <= 1;
        minusBtn.addEventListener("click", function(){
            if(item.quantity > 1){
                item.quantity -= 1;
                renderCart();
            }
        });

        const qtyText = document.createElement("span");
        qtyText.textContent = item.quantity;

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "btn btn-outline-secondary btn-sm px-2";
        plusBtn.textContent = "+";
        plusBtn.addEventListener("click", function(){
            item.quantity += 1;
            renderCart();
        });

        qtyWrap.appendChild(minusBtn);
        qtyWrap.appendChild(qtyText);
        qtyWrap.appendChild(plusBtn);
        tdQty.appendChild(qtyWrap);
        tr.appendChild(tdQty);

        const tdLineTotal = document.createElement("td");
        tdLineTotal.className = "fw-semibold text-price";
        tdLineTotal.textContent = formatMoney(lineTotal);
        tr.appendChild(tdLineTotal);

        const tdRemove = document.createElement("td");
        tdRemove.className = "text-end";
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-outline-danger btn-sm";
        removeBtn.textContent = "Xóa";
        removeBtn.addEventListener("click", function(){
            cart = cart.filter(function(cartItem){
                return cartItem.id !== item.id;
            });
            renderCart();
        });
        tdRemove.appendChild(removeBtn);
        tr.appendChild(tdRemove);

        cartBody.appendChild(tr);
    });

    cartCount.textContent = totalQty;
    cartTotal.textContent = formatMoney(totalPrice);
}

clearCartBtn.addEventListener("click", function(){
    cart = [];
    renderCart();
});

function showFormMessage(message, type){
    formMessage.className = "mt-3 alert alert-" + type;
    formMessage.textContent = message;
}

bookingForm.addEventListener("submit", function(event){
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if(cart.length === 0){
        showFormMessage("Giỏ hàng đang trống. Vui lòng chọn ít nhất một tour.", "danger");
        return;
    }

    if(fullName === ""){
        showFormMessage("Vui lòng nhập họ và tên.", "danger");
        fullNameInput.focus();
        return;
    }

    if(!emailRegex.test(email)){
        showFormMessage("Vui lòng nhập email hợp lệ.", "danger");
        emailInput.focus();
        return;
    }

    if(!phoneRegex.test(phone)){
        showFormMessage("Số điện thoại phải gồm đúng 10 chữ số.", "danger");
        phoneInput.focus();
        return;
    }

    const totalGuests = cart.reduce(function(sum, item){
        return sum + item.quantity;
    }, 0);
    const totalAmount = cart.reduce(function(sum, item){
        return sum + item.cost * item.quantity;
    }, 0);

    showFormMessage(
        "Đặt tour thành công! Cảm ơn " + fullName + " (" + totalGuests + " khách, tổng tiền " + formatMoney(totalAmount) + ").",
        "success"
    );

    bookingForm.reset();
    cart = [];
    renderCart();
});

renderCart();

