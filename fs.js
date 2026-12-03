const ds = [
    { name: "Hoàng Văn Tài", money: 850 },
    { name: "Cốp", money: 123 },
    { name: "David", money: 456 },
    { name: "Lan", money: 320 },
    { name: "Minh", money: 90 }
];

const q = msg.req.query || {};
const min = Number(q.min) || 0;
const order = q.sort === "asc" ? "asc" : "desc";

let list = ds.filter(s => s.money >= min);

list.sort((a, b) => order === "asc" ? a.money - b.money : b.money - a.money);

list = list.map((s, i) => ({
    rank: i + 1,
    name: s.name,
    money: s.money,
    level: s.money >= 500 ? "Giàu" : (s.money >= 200 ? "Khá" : "Trung bình")
}));

const total = list.reduce((t, s) => t + s.money, 0);

msg.payload = {
    ok: 1,
    msg: "thành công",
    dssv: list,
    thongke: {
        so_luong: list.length,
        tong: total,
        trung_binh: list.length ? Math.round(total / list.length) : 0
    }
};

return msg;