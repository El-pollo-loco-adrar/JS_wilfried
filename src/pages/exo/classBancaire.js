//!Comptes bancaires

// class CompteBancaire{
//     constructor (nom){
//         this.nom = nom;
//         this.solde = 0;
//     }
//     //METHODES

//     //?Description
//     decrire(){
//         return(`Titulaire : ${this.nom}, solde : ${this.solde}`);
//     }

//     //?Ajout
//     crediter(montant){
//         this.solde += montant;
//         console.log(`Ajout de : ${montant} pour : ${this.nom}`);
//     }
//     //?Retirer
//     retirer(montant){
//         if(montant >= this.solde){
//             console.log(`---->${this.nom}, retrait de ${montant} refusé avec un solde : ${this.solde}`);
//         }else{
//             this.solde -= montant;
//             console.log(`Retrait de : ${montant} pour : ${this.nom}`);
//         }
//     }

//     //?Virement
//     virer(montant, membre){
//         if(montant >= this.solde){
//             console.log(`Le virement de : ${montant} est refusé`)
//         }else{
//             this.solde -= montant;
//             membre.solde += montant;
//             console.log(`Virement de : ${montant} de : ${this.nom} vers : ${membre.nom}`);
//             console.log(`Ajout de ${montant} pour ${membre.nom}`);
//             console.log(`Retrait de : ${montant} pour ${this.nom}`);
//         }
//     }
// }

// // Main, gère 3 comptes bancaires dans un tableau associatif
// const lesComptes = {
//     Alex: new CompteBancaire("Alex"),
//     Clovis: new CompteBancaire("Clovis"),
//     Marco: new CompteBancaire("Marco"),
// };

// // lecture tableau associatif ou Objet["truc"]
// // Crédite et décrit chaque compte
// for (let key in lesComptes) {
//     lesComptes[key].crediter(1000);
// }

// // un retrait de 100 par Alex
// lesComptes["Alex"].retirer(100);
// // un petit virement: Marco Vire 300 à Clovis
// lesComptes["Marco"].virer(300, lesComptes["Clovis"]);
// // un petit retrait incorrect (doit déclencher erreur custom) : 
// // Alex fait un retrait de 1200
// lesComptes["Alex"].retirer(1200);
// // bilan : faire une déscription de tous les comptes en console (ou DOM ?)
// for (let key in lesComptes) {
//     console.log(lesComptes[key].decrire());
// }

//! Bibliothèque

class Livre{
    constructor(titre, auteur){
        this.titre = titre;
        this.auteur = auteur;
        this.disponible = true;
    }

    emprunter(){
        try{
            if(!this.disponible){
                throw new Error(`Le livre${this.titre} n'est pas dispo`);
            }
            this.disponible = false
        }catch(error){
            console.error(error.message);
        }
    }

    retourner(){
        this.disponible= true;
    }
}

class Bibliotheque{
    constructor(nom){
        this.nom = nom;
        this.livres = [];
    }

    ajouterLivre(livre){
        this.livres.push(livre);
    }
    emprunterLivre(titre){
        try{
            const livre = this.livres.find(unLivre => unLivre.titre === titre);
            if(!livre){
                throw new Error(`Le livre ${titre} n'existe pas dans la bibliothèque!`);
            }
            livre.emprunter();
        }catch (error){
            console.error(error.message);
        }
    }
    retournerLivre(titre){
        try{
            const livre = this.livres.find(unLivre => unLivre.titre === titre);
            if (!livre){
                throw new Error(`Le livre "${titre}" n'a jamais été en stock dans la bibli.`);
            }
            livre.retourner();
        }catch(error){
            console.error(error.message);
        }
    }
}

// Exemple d'utilisation scénario
const maBibliotheque = new Bibliotheque("Ma Bibliothèque");
const livre1 = new Livre("1984", "George Orwell");
const livre2 = new Livre("Le Gros Petit Prince", "Steven Seagal");
maBibliotheque.ajouterLivre(livre1);
maBibliotheque.ajouterLivre(livre2);
maBibliotheque.emprunterLivre("1984"); // Livre emprunté avec succès.
maBibliotheque.emprunterLivre("1984"); // Déclenche exception livre n'est plus disponible.
maBibliotheque.retournerLivre("1984"); // Livre retourné avec succès.
maBibliotheque.retournerLivre("Bratisla Bios"); // Le Livre n'a jamais existé dans la bibliothèque.
maBibliotheque.emprunterLivre("198999"); // Déclenche exception livre n'existe pas