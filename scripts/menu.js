const openBtn = document.getElementById("burger-button")
const closeBtn = document.getElementById("close-button")
const dailog = document.getElementById("mobile-overlay")
if (openBtn && dailog && closeBtn) {
  openBtn.addEventListener("click", () => {
    dailog.showModal()
    dailog.classList.remove("visually-hidden");
  })

  closeBtn.addEventListener("click", () => {
    dailog.close()
    dailog.classList.add("visually-hidden");
  })
}
