const openBtn = document.getElementById("burger-button")
const closeBtn = document.getElementById("close-button")
const dialog = document.getElementById("mobile-overlay")
if (openBtn && dialog && closeBtn) {
  openBtn.addEventListener("click", () => {
    dialog.showModal()
    dialog.classList.remove("visually-hidden")

  })

  closeBtn.addEventListener("click", () => {
    dialog.close()
    dialog.classList.add("visually-hidden")
  })
}
