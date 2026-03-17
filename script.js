// Server ảnh ổn định nhất hiện nay cho Rider-Waite
const IMG_SERVER = "https://www.sacred-texts.com/tarot/pkt/img/";

// Khởi tạo danh sách 78 lá bài
const deck = [];

// 22 Lá Ẩn Chính (Major Arcana)
const majorNames = [
    "The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor",
    "The Hierophant", "The Lovers", "The Chariot", "Strength", "The Hermit",
    "Wheel of Fortune", "Justice", "The Hanged Man", "Death", "Temperance",
    "The Devil", "The Tower", "The Star", "The Moon", "The Sun", "Judgement", "The World"
];

majorNames.forEach((name, i) => {
    let fileName = i.toString().padStart(2, '0') + ".jpg"; // 00.jpg, 01.jpg...
    deck.push({ name: name, img: fileName });
});

// 56 Lá Ẩn Phụ (Minor Arcana)
const suits = [
    { name: "Wands", prefix: "wa" },
    { name: "Cups", prefix: "cu" },
    { name: "Swords", prefix: "sw" },
    { name: "Pentacles", prefix: "pe" }
];
const ranks = ["Ace", "02", "03", "04", "05", "06", "07", "08", "09", "10", "Page", "Knight", "Queen", "King"];

suits.forEach(suit => {
    ranks.forEach(rank => {
        let rName = rank === "Ace" ? "ac" : rank.toLowerCase().substring(0, 2);
        // Map rank sang ký hiệu file của server
        if (rank === "Page") rName = "pa";
        if (rank === "Knight") rName = "kn";
        if (rank === "Queen") rName = "qu";
        if (rank === "King") rName = "ki";

        let fileName = suit.prefix + rName + ".jpg";
        deck.push({
            name: `${rank.replace('0','')} of ${suit.name}`,
            img: fileName
        });
    });
});

function drawCard() {
    const container = document.getElementById('spread-container');

    // Bốc ngẫu nhiên
    const randomCard = deck[Math.floor(Math.random() * deck.length)];
    const isReversed = Math.random() > 0.5;

    // Tạo HTML lá bài
    const cardEl = document.createElement('div');
    cardEl.className = 'card';

    // Link ảnh hoàn chỉnh
    const finalImgSrc = IMG_SERVER + randomCard.img;

    cardEl.innerHTML = `
        <div class="card-inner">
            <div class="card-front"></div>
            <div class="card-back">
                <img src="${finalImgSrc}" 
                     style="transform: ${isReversed ? 'rotate(180deg)' : 'none'}"
                     onerror="this.src='https://via.placeholder.com/180x320?text=Card+Loading...'">
                <div class="card-info">
                    <strong>${randomCard.name}</strong><br>
                    <span>${isReversed ? '☾ Nghĩa Ngược' : '☀ Nghĩa Xuôi'}</span>
                </div>
            </div>
        </div>
    `;

    container.appendChild(cardEl);

    // Kích hoạt lật bài sau khi thêm vào giao diện
    setTimeout(() => {
        cardEl.classList.add('flipped');
    }, 100);
}

function resetSpread() {
    document.getElementById('spread-container').innerHTML = '';
}