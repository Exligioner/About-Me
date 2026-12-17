const btn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

const heading = document.getElementById("home");
const fullText = heading.textContent.trim();   // "Hi, I am Angelo!"

heading.setAttribute("aria-label", fullText);  // screen readers read the full text
heading.textContent = "";
heading.classList.add("typing");

let i = 0;

function typeNext() {
    if (i < fullText.length) {
        heading.textContent += fullText.charAt(i);
        i++;
        setTimeout(typeNext, 100);             // 100ms between letters
    } else {
        heading.classList.remove("typing");    // stop the cursor when done
    }
}

typeNext();

const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});