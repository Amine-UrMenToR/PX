// Diagrams written for the tests, in the notation the AI is asked for (prompt.js).
export const DIAGRAMS = {
class: `@startuml
title Gestion d'une bibliothèque
abstract class Personne {
  # nom : String
  # email : String
  + seConnecter() : Boolean
}
class Adherent {
  - numero : int
  - {static} compteur : int
  + emprunter(l : Livre) : Emprunt
}
class Bibliothecaire
class Livre {
  - isbn : String
  - titre : String
  - prix : double
  + estDisponible() : Boolean
}
class Exemplaire {
  - code : String
}
class Emprunt {
  - dateDebut : Date
  - dateRetour : Date
}
interface Notifiable {
  + notifier() : void
}
enum Statut {
  DISPONIBLE
  EMPRUNTE
}
Personne <|-- Adherent
Personne <|-- Bibliothecaire
Livre "1" *-- "1..*" Exemplaire
Adherent "0..*" -- "0..*" Exemplaire : emprunte
(Adherent, Exemplaire) .. Emprunt
Adherent ..|> Notifiable
Exemplaire --> "1" Statut
@enduml`,
usecase: `@startuml
left to right direction
actor "Client" as C
actor "Client Premium" as CP
actor "Gérant" as G
actor "Banque" as B <<secondaire>>
rectangle "Boutique en ligne" {
  usecase "Passer une commande" as UC1
  usecase "S'authentifier" as UC2
  usecase "Payer en ligne" as UC3
  usecase "Appliquer un code promo" as UC4
  usecase "Gérer le catalogue" as UC5
  usecase "Consulter le catalogue" as UC6
}
CP --|> C
C --> UC1
C -- UC6
G -- UC5
UC1 ..> UC2 : <<include>>
UC5 ..> UC2 : <<include>>
UC1 ..> UC3 : <<include>>
UC4 ..> UC1 : <<extend>> [code valide]
UC3 -- B
@enduml`,
sequence: `@startuml
actor Client
participant ":Distributeur" as D
participant ":Banque" as B
Client -> D : insererCarte(numero)
activate D
D -> B : verifier(numero, code)
activate B
B --> D : ok
deactivate B
alt solde suffisant
  D -> D : preparerBillets()
  D --> Client : billets
else solde insuffisant
  D --> Client : "Refusé"
end
loop [tant que le client continue]
  Client ->> D : demanderOperation()
end
create participant ":Ticket" as T
D -> T : <<create>>
D --> Client : carte
deactivate D
@enduml`,
state: `@startuml
[*] --> EnAttente
EnAttente : entry / afficher("Prêt")
EnAttente --> Validee : valider [stock > 0] / reserver()
Validee --> Expediee : expedier
state Expediee {
  [*] --> EnRoute
  EnRoute --> Livree : livrer
}
EnAttente --> Annulee : annuler
Validee --> Validee : modifier
Annulee --> [*]
Expediee --> [*] : confirmer
@enduml`,
activity: `@startuml
|Client|
start
:Choisir les articles;
:Valider le panier;
|Système|
if (Stock disponible ?) then (oui)
  :Calculer le total;
  fork
    :Débiter la carte;
  fork again
    :Préparer le colis;
  end fork
  |Livreur|
  :Livrer le colis;
else (non)
  |Système|
  :Avertir le client;
endif
|Client|
:Recevoir un message;
stop
@enduml`,
loop: `@startuml
start
repeat
  :Saisir le code;
repeat while (Code correct ?) is (non) not (oui)
while (Encore un article ?) is (oui)
  :Scanner l'article;
endwhile (non)
if (Total > 100 ?) then (oui)
  :Remise 10 %;
endif
:Imprimer le ticket;
stop
@enduml`,
object: `@startuml
object "a1 : Adherent" as a1 {
  numero = 12
  nom = "Sami"
}
object "l1 : Livre" as l1 {
  titre = "UML"
}
a1 -- l1 : emprunte
@enduml`};
Object.assign(DIAGRAMS, {
class2: `@startuml
class Employe {
  - matricule : int
  - nom : String
  - salaire : double
  + calculerPrime(taux : double) : double
}
class Departement {
  - libelle : String
}
class Projet {
  - code : String
  - budget : double
}
class Affectation {
  - role : String
  - nbHeures : int
}
class Adresse {
  - ville : String
}
class Societe
Employe "0..*" -- "0..1" Employe : supervise
Employe "1..*" -- "1" Departement : travaille dans
Employe "1..*" -- "0..*" Projet : participe
(Employe, Projet) .. Affectation
Employe *-- "1" Adresse
Societe "1" o-- "1..*" Departement
Departement "1" --> "0..*" Projet : finance
class Directeur extends Employe
@enduml`,
usecase2: `@startuml
actor Patient
actor Medecin
actor Secretaire
actor "Système de paiement" as SP <<secondaire>>
rectangle Clinique {
  (Prendre un rendez-vous) as A
  (Annuler un rendez-vous) as B
  (Consulter le dossier) as C
  (Rédiger une ordonnance) as D
  (S'authentifier) as E
  (Payer la consultation) as F
  (Envoyer un rappel) as G
  (Imprimer) as H
}
Patient -- A
Patient -- B
Patient -- F
Medecin -- C
Medecin -- D
Secretaire -- A
Secretaire -- C
A ..> E : <<include>>
B ..> E : <<include>>
C ..> E : <<include>>
D ..> E : <<include>>
D ..> C : <<include>>
G ..> A : <<extend>>
H ..> D : <<extend>>
F -- SP
@enduml`,
sequence2: `@startuml
actor Utilisateur as U
participant "IHM" as I
participant "Controleur" as C
database "BD" as D
U -> I : saisir(login, mdp)
I -> C : verifier(login, mdp)
C -> D : chercherUtilisateur(login)
D --> C : utilisateur
alt mot de passe correct
  loop pour chaque droit
    C -> D : lireDroit(i)
    D --> C : droit
  end
  C --> I : session
  I --> U : afficher l'accueil
else mot de passe incorrect
  opt 3 essais
    C -> C : bloquerCompte()
  end
  C --> I : erreur
  I --> U : afficher "Erreur"
end
ref over U, I : Se déconnecter
destroy C
@enduml`,
state2: `@startuml
state c <<choice>>
state f1 <<fork>>
state j1 <<join>>
[*] --> Arret
Arret --> c : demarrer
c --> Marche : [batterie >= 20]
c --> Arret : [batterie < 20]
Marche --> f1
f1 --> Lavage
f1 --> Affichage
Lavage --> j1
Affichage --> j1
j1 --> Fin
Fin --> [*]
@enduml`,
activity2: `@startuml
|Etudiant|
start
:Déposer le dossier;
|Administration|
:Vérifier le dossier;
if (Dossier complet ?) then (non)
  |Etudiant|
  :Compléter le dossier;
else (oui)
endif
|Jury|
:Examiner le dossier;
if (Accepté ?) then (oui)
  |Administration|
  :Inscrire l'étudiant;
  if (Boursier ?) then (oui)
    :Exonérer des frais;
  else (non)
    :Encaisser les frais;
  endif
else (non)
  |Administration|
  :Envoyer le refus;
  stop
endif
|Etudiant|
:Recevoir la carte;
stop
@enduml`,
packages: `@startuml
package "Présentation" {
  class Vue
}
package "Métier" {
  class Commande {
    - date : Date
  }
  class Ligne {
    - quantite : int
  }
}
Vue ..> Commande : utilise
Commande "1" *-- "1..*" Ligne
@enduml`});

// Automata of a compilers course: a state diagram with a final state is drawn with circles
Object.assign(DIAGRAMS, {
  afd: `@startuml
[*] --> A
A --> B : a
A --> A : b
B --> B : a
B --> C : b
C --> B : a
C --> A : b
state C <<final>>
@enduml`,
  afdEmpty: `@startuml
title AFD
[*] --> 0
state 0 <<final>>
0 --> 1 : a
1 --> 0 : a
0 --> 0 : b
1 --> 1 : b
@enduml`,
  thompson: `@startuml
[*] --> 0
0 --> 1 : ε
0 --> 3 : ε
1 --> 2 : a
3 --> 4 : b
2 --> 5 : ε
4 --> 5 : ε
state 5 <<final>>
@enduml`});
