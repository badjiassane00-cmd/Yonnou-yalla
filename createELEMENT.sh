#!/bin/bash 
if [ -z "$1" ]; then
  echo "Usage: ./createELEMENT.sh nom"
  exit 1
fi
nom=$1

projet="/home/assane/Bureau/$nom"

mkdir -p "$projet"

# touch "$projet/acceuil.js"
# touch "$projet/profil.js"
# touch "$projet/inscription.js"
# touch "$projet/index.html"
# touch "$projet/style.css"

cp index.html "$projet/"
cp style.css "$projet/"
cp acceuil.js "$projet/"
cp profil.js "$projet/"
cp inscription.js "$projet/"




echo "Projet $nom créé avec succès dans $projet"

 