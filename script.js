// --- Data: two stacks + the current page --------------------------------
const PAGES = {
  home:    { title: "Home",    text: "Welcome. Visit a few pages, then press Back to watch the stacks move." },
  about:   { title: "About",   text: "Two stacks are enough to model browser history: one for pages behind you, one for pages ahead." },
  blog:    { title: "Blog",    text: "Going Back moves the current page onto the forward stack, so you can return to it." },
  pricing: { title: "Pricing", text: "Visiting a brand-new page clears the forward stack, just like a real browser." },
  contact: { title: "Contact", text: "Try: Home, About, Blog, Back, Back, then Pricing. The forward stack empties." }
};

const backStack = [];
const forwardStack = [];
let current = "home";

// --- Core operations -----------------------------------------------------
function visit(page) {
  if (page === current) return;
  backStack.push(current);
  forwardStack.length = 0;      // new navigation invalidates "forward"
  current = page;
  render();
}

function goBack() {
  if (backStack.length === 0) return;
  forwardStack.push(current);
  current = backStack.pop();
  render();
}

function goForward() {
  if (forwardStack.length === 0) return;
  backStack.push(current);
  current = forwardStack.pop();
  render();
}

// --- Rendering -----------------------------------------------------------
const $ = (id) => document.getElementById(id);

function renderStack(listEl, stack) {
  listEl.innerHTML = "";
  // Show the top of the stack first
  for (let i = stack.length - 1; i >= 0; i--) {
    const li = document.createElement("li");
    li.textContent = PAGES[stack[i]].title;
    listEl.appendChild(li);
  }
}

function render() {
  const page = PAGES[current];

  $("address").textContent = `https://example.com/${current}`;
  $("page").innerHTML = `<h2>${page.title}</h2><p>${page.text}</p>`;
  $("current").textContent = page.title;

  renderStack($("back-stack"), backStack);
  renderStack($("forward-stack"), forwardStack);

  $("back").disabled = backStack.length === 0;
  $("forward").disabled = forwardStack.length === 0;

  document.querySelectorAll("#links button").forEach((btn) => {
    if (btn.dataset.page === current) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  // Small cue on the newly changed top items
  [$("current"), $("back-stack").firstElementChild, $("forward-stack").firstElementChild]
    .forEach((el) => {
      if (!el) return;
      el.classList.remove("pop");
      void el.offsetWidth;      // restart animation
      el.classList.add("pop");
    });
}

// --- Setup ---------------------------------------------------------------
Object.keys(PAGES).forEach((key) => {
  const btn = document.createElement("button");
  btn.textContent = PAGES[key].title;
  btn.dataset.page = key;
  btn.addEventListener("click", () => visit(key));
  $("links").appendChild(btn);
});

$("back").addEventListener("click", goBack);
$("forward").addEventListener("click", goForward);

document.addEventListener("keydown", (e) => {
  if (!e.altKey) return;
  if (e.key === "ArrowLeft")  { e.preventDefault(); goBack(); }
  if (e.key === "ArrowRight") { e.preventDefault(); goForward(); }
});

render();
