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
    btn.textContent="Thêm vào giỏ hàng"
    body.appendChild(btn);
});

