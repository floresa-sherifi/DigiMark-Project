const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
const question = item.querySelector(".faq-question");
const answer = item.querySelector(".faq-answer");
const icon = item.querySelector(".icon");

question.addEventListener("click", () => {

const isOpen = item.classList.contains("open");

// mbyll të gjitha
faqItems.forEach(i => {
i.classList.remove("open");
i.querySelector(".faq-answer").style.display = "none";
i.querySelector(".icon").textContent = "+";
});

// hap vetem kete
if (!isOpen) {
item.classList.add("open");
answer.style.display = "block";
icon.textContent = "-";
}
});
});
