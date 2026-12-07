const stepButtons = [...document.querySelectorAll(".step-button")];
const screenCaption = document.querySelector("#screen-caption");
const captions = {
  tipo: "Cotización en el prototipo",
  agenda: "Calendario en el prototipo",
  seguimiento: "Seguimiento en el prototipo",
};

function selectScreen(selectedButton) {
  for (const button of stepButtons) {
    const isSelected = button === selectedButton;
    button.setAttribute("aria-expanded", String(isSelected));
    document.getElementById(button.getAttribute("aria-controls")).hidden = !isSelected;
    document.getElementById(`screen-${button.dataset.screen}`).hidden = !isSelected;
  }
  screenCaption.textContent = captions[selectedButton.dataset.screen];
}

for (const button of stepButtons) {
  button.addEventListener("click", () => selectScreen(button));
}
