document.addEventListener("DOMContentLoaded", function () {
    var heart = document.getElementById('heart');

    // Ambil ukuran hati setelah render
    var heartW = heart.offsetWidth;
    var heartH = heart.offsetHeight;

    // Hati ngikutin kursor
    document.addEventListener("mousemove", function (event) {
        var x = event.clientX - (heartW / 2);
        var y = event.clientY - (heartH / 2);
        heart.style.transform = `translate(${x}px, ${y}px) rotate(-45deg)`;
    });
});
