// Fait apparaître les sections en fondu quand elles entrent dans l'écran.
const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
        if (entree.isIntersecting) {
            entree.target.classList.add("visible");
            observateur.unobserve(entree.target); // une seule fois
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".apparait").forEach((el) => observateur.observe(el));
