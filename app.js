const root = document.documentElement;
root.classList.toggle("light", localStorage.theme === "light");
document.querySelector("button").onclick = () => {
  localStorage.theme = root.classList.toggle("light") ? "light" : "dark";
};
