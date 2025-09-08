//!Exercice IMC
class Imc{
    constructor(nom, poids, taille){
        this.nom = nom;
        this.poids = poids;
        this.taille = taille;
        this.Imc = this.calculImc();
    }
    calculImc(){
        return (this.poids / this.taille ** 2).toFixed(2);
    }
    display(){
        console.log(`${this.nom} pèse ${this.poids} kg et mesure ${this.taille} cm. Son IMC est donc de : ${this.Imc}`);
    }
}

let list = [
new Imc("Sébastien Chabal", 135, 1.7),
new Imc("Escaladeuse", 45, 1.68),
new Imc("JOJO ", 300, 2),
new Imc("Gontrand ", 90, 1.75),
new Imc("Colonel Clock ", 200, 1.75),
new Imc("JOsiane de la Vega", 99, 1.55),
];

list.forEach((imc) => imc.display());


// //!Exercice PME
// class Employee{
//     constructor(nom, prenom, age, salaire){
//         this.nom = nom;
//         this.prenomnom = prenom;
//         this.age = age;
//         this.salaire = salaire;
//         this.cout = this.calculCout();
//     }
//     getCout(){
//         return this.cout;
//     }
//     calculCout(){
//         const NB_MOIS_SAL = 12;
//         const LA_TAXE = 0.9
//         return this.salaire * NB_MOIS_SAL*(1+LA_TAXE);
//     }
// }

// class Pme{
//     constructor(nom, equipe, ventes, coutsFIxes, achats){
//         this.nom = nom;
//         this.equipe= equipe;
//         this.ventes = ventes;
//         this.coutsFIxes = coutsFIxes;
//         this.achats = achats
//         this.bilan;
//     }
//     bilanCalculed(){
//         console.log(this.equipe);
//         let cumulEquipe = 0;
//         console.log(`${this.nom} : coût initial : ${this.cout}`);
        
//         for (let unSalarie of this.equipe){
//             cumulEquipe += unSalarie.getCout();
//         }
//         console.log(`${this.nom} : Cout Total Equipe : ${cumulEquipe}`);
//         this.cout += cumulEquipe;
//         console.log(`${this.nom} : VENTES : ${this.ventes}`);

//         this.bilan = this.ventes - this.cout;
//         console.log(`${this.nom} : BILAN : ${this.bilan}`)
//     }
// }

// // Scénario
// const pme = new Pme(
//     //Le nom entreprise
//     "Ma Petite Entreprise - ",
//     //L'equipe de salariés (un tableau)
//     [new Employee("Duval", "Paul", 30, 2000),
//     new Employee("Durand", "Alain", 40, 3000),
//     new Employee("Dois", "Sylvia", 50, 4000),],
//     //le revenu , frais fixe, frais d'achat
//     300000,
//     20000,
//     50000);
// pme.bilanCalculed();

