document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn");
  const target = document.getElementById("target");

  btn.addEventListener("click", () => {

    // 기존 AR 제거
    target.querySelectorAll(".ar-item").forEach(el => el.remove());

    const items = [
      { id: "#lemonImg", pos: "0 0 0" },
      { id: "#appleImg", pos: "0.5 0 0" },
      { id: "#treeImg",  pos: "-0.5 0 0" }
    ];

    items.forEach(item => {
      const el = document.createElement("a-plane");
      el.classList.add("ar-item");
      el.setAttribute("src", item.id);
      el.setAttribute("position", item.pos);
      el.setAttribute("width", "0.4");
      el.setAttribute("height", "0.4");
      //el.setAttribute("look-at", "[camera]");
      el.setAttribute(
        "animation",
        "property: rotation; to: 0 360 0; loop: true; dur: 12000"
      );
      target.appendChild(el);
    });
  });
});
