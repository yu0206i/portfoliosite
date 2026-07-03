// // ====================== 要素取得 ======================
// const sliders = document.querySelectorAll(".slider");
// const modal = document.getElementById("modal");
// const modalImg = document.getElementById("modal-img");
// const caption = document.getElementById("caption");
// const closeBtn = document.querySelector(".close");
// const header = document.querySelector(".header");

// // ====================== モーダルを閉じる関数 ======================
// function closeModal() {
//     modal.style.display = "none";
//     header.classList.remove("hide");
// }

// const modalDate = document.getElementById("modal-date");

// // ====================== スライダー ======================
// sliders.forEach(slider => {

//     const section = slider.parentElement;
//     const prev = section.querySelector(".prev");
//     const next = section.querySelector(".next");

//     const scrollAmount = 300;

//     if (prev && next) {

//         next.addEventListener("click", () => {
//             slider.scrollBy({
//                 left: scrollAmount,
//                 behavior: "smooth"
//             });
//         });

//         prev.addEventListener("click", () => {
//             slider.scrollBy({
//                 left: -scrollAmount,
//                 behavior: "smooth"
//             });
//         });

//     }

// });

// // ====================== モーダル（画像クリック） ======================
// const images = document.querySelectorAll(".card img");

// images.forEach(img => {

//     img.addEventListener("click", () => {

//         modal.style.display = "flex";
//         modalImg.src = img.getAttribute("src");
//         caption.textContent = img.alt || "";
//         header.classList.add("hide");

//     });

// });


// // ====================== 閉じるボタン ======================
// if (closeBtn) {
//     closeBtn.addEventListener("click", closeModal);
// }

// // ====================== 背景クリックで閉じる ======================
// modal.addEventListener("click", (e) => {

//     if (e.target === modal) {
//         closeModal();
//     }

// });

// // ====================== ESCキーで閉じる ======================
// document.addEventListener("keydown", (e) => {

//     if (e.key === "Escape") {
//         closeModal();
//     }

// });


const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalDate = document.getElementById("modal-date");
const modalTitle = document.getElementById("modal-title");
const modalCaption = document.getElementById("modal-caption");
const closeBtn = document.querySelector(".close");
const header = document.querySelector(".header");

function closeModal() {
    modal.style.display = "none";
    header.classList.remove("hide");
}

// スライダー（そのまま）
document.querySelectorAll(".slider").forEach(slider => {

    const section = slider.parentElement;
    const prev = section.querySelector(".prev");
    const next = section.querySelector(".next");

    const scrollAmount = 300;

    if (prev && next) {

        next.addEventListener("click", () => {
            slider.scrollBy({
                left: scrollAmount,
                behavior: "smooth"
            });
        });

        prev.addEventListener("click", () => {
            slider.scrollBy({
                left: -scrollAmount,
                behavior: "smooth"
            });
        });

    }

});

// モーダル表示
document.querySelectorAll(".card img").forEach(img => {

    img.addEventListener("click", () => {

        modal.style.display = "flex";
        modalImg.src = img.src;

        modalDate.textContent = img.dataset.date || "";
        modalTitle.textContent = img.dataset.title || "";
        modalCaption.textContent = img.dataset.desc || "";

        header.classList.add("hide");

    });

});

// 閉じる
closeBtn.addEventListener("click", closeModal);

// 背景クリック
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

// ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});