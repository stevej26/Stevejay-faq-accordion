const showIcons = document.querySelectorAll(".plus-icon");
const answer = document.querySelectorAll(".answer");
const hideIcon = document.querySelectorAll(".minus-icon");
const toggleBtn = document.querySelectorAll(".question");
//console.log(answer)

showIcons.forEach((img) => {
    img.addEventListener("click", () => {
        const parentContainer = img.closest(".q-and-a");
        const targetAnswer = parentContainer.querySelector(".answer");
        targetAnswer.classList.toggle("show");

  
        if (targetAnswer.classList.contains("show")) {
            img.src = "assets/images/icon-minus.svg"
        }
        else {
            img.src = "assets/images/icon-plus.svg"
        };

    });
});

