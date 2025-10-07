document.addEventListener('DOMContentLoaded', () => {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
        // Lấy mức độ kỹ năng từ thuộc tính data-level
        const level = bar.getAttribute('data-level');
        
        // Đặt chiều rộng của span bên trong (thanh tiến trình)
        const progressSpan = bar.querySelector('span');
        
        // Sử dụng setTimeout để đảm bảo hiệu ứng chuyển động (transition) được kích hoạt
        // sau khi DOM đã load hoàn toàn
        setTimeout(() => {
            progressSpan.style.width = level + '%';
        }, 100); 
    });
});