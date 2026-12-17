// 머리줄 배경 전환, 모바일 메뉴, 스크롤 나타나기
const hd = document.querySelector(".hd");
const onScroll = () => hd && hd.classList.toggle("on", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav");
if (menu && nav) {
  menu.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
}

const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".rv").forEach((el) => io.observe(el));
