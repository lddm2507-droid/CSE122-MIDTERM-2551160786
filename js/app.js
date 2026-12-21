// Bài thi CSE122: viết JavaScript tại đây.
const tours=document.querySelectorAll("catalog");
tours[
    {id=1, name="Tour Hạ Long 2N1Đ", title="Du thuyền, tham quan vịnh và hang động", cost=2990000},
    {id=2, name="Tour Hội An 3N2Đ", title="Phố cổ làng nghề và ẩm thực đặc sắc", cost=4290000},
    {id=3, name="Tour Sa Pa 3N2Đ", title="Ruộng bậc thang, Fansipan và bản làng", cost=4990000},
]

tours.forEach(tour){
    const col=document.createElement("div");
    col.appendChild(tour);

    const card=document.createElement("article");
    card.appendChild(tour);

    col
}
