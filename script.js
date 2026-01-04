document.getElementById("calculForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche le rechargement de la page

    // Récupération des valeurs
    let n1 = document.getElementById("nombre1").value;
    let n2 = document.getElementById("nombre2").value;
    let messageErreur = document.getElementById("messageErreur");

    // Réinitialisation du message d'erreur
    messageErreur.textContent = "";

    // Conversion en nombres
    n1 = Number(n1);
    n2 = Number(n2);

    // Vérification des saisies
    if (isNaN(n1) || isNaN(n2)) {
        messageErreur.textContent = "Veuillez saisir uniquement des nombres valides.";
        return;
    }

    // Gestion de la division par zéro
    if (n2 === 0) {
        messageErreur.textContent = "Erreur : la division par zéro est impossible.";
        return;
    }

    // Calculs
    document.getElementById("somme").textContent = n1 + n2;
    document.getElementById("difference").textContent = n1 - n2;
    document.getElementById("produit").textContent = n1 * n2;
    document.getElementById("quotient").textContent = (n1 / n2).toFixed(2);
});