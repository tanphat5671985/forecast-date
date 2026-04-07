const days = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"];
const deepPhrases = [
    "Đang nạp dữ liệu từ Wikipedia...",
    "Đang kiểm tra xem Trái Đất còn quay không...",
    "Đang hỏi ý kiến ChatGPT (nhưng nó bận rồi)...",
    "Đang giải mã ma trận thời gian...",
    "Đang bẻ cong không gian để nhìn sang ngày mai...",
    "Đang tính toán tỷ lệ nợ nần của user...",
    "Đang chuẩn bị câu trả lời cực kỳ bất ngờ...",
    "99.9% - Sắp tìm thấy chân lý..."
];

document.getElementById('thinkBtn').addEventListener('click', function() {
    const btn = this;
    const card = document.getElementById('mainCard');
    const loader = document.getElementById('loader');
    const resultDiv = document.getElementById('result');
    const statusText = document.getElementById('statusText');
    const progressFill = document.getElementById('progressFill');
    const tomorrowResult = document.getElementById('tomorrowResult');

    // 1. Khởi động hiệu ứng "nghiêm trọng"
    btn.disabled = true;
    btn.innerText = "ĐANG VẮT KIỆT CPU...";
    resultDiv.classList.add('hidden');
    loader.classList.remove('hidden');
    card.classList.add('shaking'); // Làm cái card rung lên

    let step = 0;
    let progress = 0;

    // 2. Chạy thanh tiến trình và thông báo xàm xí
    const interval = setInterval(() => {
        if (step < deepPhrases.length) {
            statusText.innerText = deepPhrases[step];
            progress += 100 / deepPhrases.length;
            progressFill.style.width = progress + "%";
            step++;
        }
    }, 700);

    // 3. Tính toán kết quả (Logic cực siêu việt)
    const selectedDay = document.getElementById('daySelect').value.split(' ')[1] + ' ' + (document.getElementById('daySelect').value.split(' ')[2] || "");
    // Tìm index của ngày (vì value select giờ dài hơn nên cần trim bớt)
    const currentIndex = days.findIndex(d => document.getElementById('daySelect').value.includes(d));
    const tomorrowIndex = (currentIndex + 1) % 7;
    const tomorrow = days[tomorrowIndex];

    // 4. Trả kết quả sau 6 giây "đau não"
    setTimeout(() => {
        clearInterval(interval);
        card.classList.remove('shaking');
        loader.classList.add('hidden');
        resultDiv.classList.remove('hidden');
        tomorrowResult.innerText = tomorrow.toUpperCase();
        
        btn.disabled = false;
        btn.innerText = "TÍNH LẠI PHÁT NỮA";
        
        // Hiệu ứng đổi màu kết quả liên tục
        let colors = ['#00f2ff', '#7000ff', '#ff0055'];
        let i = 0;
        setInterval(() => {
            tomorrowResult.style.color = colors[i % colors.length];
            i++;
        }, 500);
    }, 6000);
});