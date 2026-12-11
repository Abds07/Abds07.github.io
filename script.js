// Agrandit une capture d'écran quand on clique dessus
const boutons = document.querySelectorAll(".zoom");
if (boutons.length) {
  const fenetre = document.createElement("dialog");
  fenetre.innerHTML = '<form method="dialog"><button>Fermer</button></form><img alt="">';
  document.body.append(fenetre);
  const grande = fenetre.querySelector("img");
  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const petite = bouton.querySelector("img");
      grande.src = petite.src;
      grande.alt = petite.alt;
      fenetre.showModal();
    });
  });
}
