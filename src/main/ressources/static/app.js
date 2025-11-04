// on attend que la page (dom) soit chargée avant de lancer le script
document.addEventListener('DOMContentLoaded', () => {

// --- Configuration initiale ---
const gridContainer = document.getElementById('grid-container'); // on récupère la grille
const messageDisplay = document.getElementById('message-display'); // on récupère la zone de message

// le mot à deviner, mis en dur pour l'instant
// plus tard, c'est le backend java qui l'enverra
const solutionWord = "METAL";

const ROWS = 6; // 6 lignes
const COLS = 5; // 5 colonnes

let currentRow = 0; // on commence à la ligne 0
let currentCol = 0; // on commence à la colonne 0
let currentGuess = []; // tableau vide pour stocker les lettres de la ligne en cours

// --- 1. Création de la grille ---
// on crée la grille dynamiquement
let grid = []; // un tableau pour garder une référence à toutes les cases
for (let r = 0; r < ROWS; r++) { // boucle pour les 6 lignes
    let rowElement = document.createElement('div');
    rowElement.className = 'grid-row';
    let rowTiles = []; // tableau pour les 5 cases de cette ligne
    for (let c = 0; c < COLS; c++) { // boucle pour les 5 cases
        let tile = document.createElement('div');
        tile.className = 'tile';
        rowElement.appendChild(tile); // ajoute la case à la ligne
        rowTiles.push(tile); // stocke la case
    }
    gridContainer.appendChild(rowElement); // ajoute la ligne à la grille
    grid.push(rowTiles); // stocke la ligne
}

// --- 2. Gestion de la saisie clavier ---
document.addEventListener('keydown', handleKeyPress); // on écoute les touches pressées

function handleKeyPress(e) {
    const key = e.key; // on récupère la touche

    //gérer la touche "Entrée"
    if (key === 'Enter') {
        if (currentCol === COLS) { // on valide que si la ligne est pleine (5 lettres)
            submitGuess(); // on lance la vérification
        }
        return; // on ne fait rien d'autre
    }

    // Gérer la touche "Retour" (Backspace)
    if (key === 'Backspace') {
        if (currentCol > 0) { // on ne peut effacer que s'il y a des lettres
            currentCol--; // on recule d'une case
            currentGuess.pop(); // on enlève la dernière lettre du tableau
            const tile = grid[currentRow][currentCol]; // on récupère la case html
            tile.textContent = ''; // on la vide
            tile.classList.remove('typing'); // on enlève la bordure
        }
        return;
    }

    // Gérer les lettres (regex pour "a" à "z", maj ou min)
    if (key.match(/^[a-zA-Z]$/) && currentCol < COLS) { // si c'est une lettre ET qu'il reste de la place
        const tile = grid[currentRow][currentCol]; // on prend la case actuelle
        tile.textContent = key.toUpperCase(); // on écrit la lettre en majuscule
        tile.classList.add('typing'); // on met la bordure de saisie
        currentGuess.push(key.toUpperCase()); // on stocke la lettre
        currentCol++; // on avance à la case suivante
        return;
    }
}

// --- 3. Logique de validation du mot ---
function submitGuess() {
    const guess = currentGuess.join(''); // on transforme le tableau ['M','E','T','A','L'] en mot "METAL"

    // TODO: C'est ici qu'on appellera l'API Java !
    // fetch('/api/check-word?guess=' + guess)
    //   .then(response => response.json())
    //   .then(results => { ... });

    // en attendant, on simule la logique avec la fonction checkWord
    let results = checkWord(guess, solutionWord);

    // Appliquer les couleurs aux cases
    for (let i = 0; i < COLS; i++) {
        const tile = grid[currentRow][i];
        tile.classList.remove('typing'); // on enlève la bordure de saisie

        // on ajoute la classe de couleur (correct, present, absent)
        // on met un délai pour animer les cases une par une
        setTimeout(() => {
            tile.classList.add(results[i]);
        }, i * 200); // 0ms, 200ms, 400ms...
    }

    // Vérifier la victoire
    if (guess === solutionWord) {
        messageDisplay.textContent = "Gagné ! Bien joué !"; // affiche message
        document.removeEventListener('keydown', handleKeyPress); // on arrête d'écouter le clavier
        return;
    }

    // si c'est pas gagné, on passe à la ligne suivante
    currentRow++;
    currentCol = 0; // on repart à la première case
    currentGuess = []; // on vide le tableau pour la prochaine tentative

    // Vérifier la défaite
    if (currentRow === ROWS) { // si on a atteint la dernière ligne
        messageDisplay.textContent = `Perdu ! Le mot était : ${solutionWord}`; // affiche défaite
        document.removeEventListener('keydown', handleKeyPress); // on arrête le jeu
    }
}

// --- 4. Fonction de comparaison (Simule le backend Java) ---
// c'est la logique principale (Word/Letter/Score)
function checkWord(guess, solution) {
    let solutionArray = solution.split(''); // mot solution en tableau
    let guessArray = guess.split(''); // mot proposé en tableau
    let results = new Array(COLS).fill('absent'); // on crée un tableau de 5 "absent" (gris)
    let solutionLetters = [...solutionArray]; // on copie la solution pour gérer les lettres doubles

    // Étape 1 : Trouver les 'correct' (vert) - bonne lettre, bonne place
    for (let i = 0; i < COLS; i++) {
        if (guessArray[i] === solutionArray[i]) {
            results[i] = 'correct'; // on met 'correct' (vert)
            solutionLetters[i] = null; // on "grille" la lettre pour ne pas la réutiliser
        }
    }

    // Étape 2 : Trouver les 'present' (jaune) - bonne lettre, mauvaise place
    for (let i = 0; i < COLS; i++) {
        // on vérifie seulement si la case n'est pas déjà 'correct'
        if (results[i] !== 'correct') {
            // si la lettre est présente dans ce qui reste de la solution
            if (solutionLetters.includes(guessArray[i])) {
                results[i] = 'present'; // on met 'present' (jaune)
                // on "grille" la lettre trouvée pour éviter les doublons
                solutionLetters[solutionLetters.indexOf(guessArray[i])] = null;
            }
        }
    }

    return results; // on renvoie le tableau des résultats (ex: ['correct', 'present', 'absent', ...])
}
});