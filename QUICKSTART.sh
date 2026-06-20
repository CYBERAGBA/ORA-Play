#!/bin/bash

# 🎵 ORA - Guide de Démarrage Rapide

echo "================================"
echo "  ORA - Lecteur Multimédia v1.0"
echo "================================"
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    echo "   Téléchargez-le depuis: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js détecté : $(node -v)"
echo ""

# Options
echo "Choisissez une option :"
echo "1) Tester dans le navigateur (mode web simple)"
echo "2) Installer comme application desktop (Electron)"
echo ""
read -p "Votre choix (1 ou 2) : " choice

case $choice in
    1)
        echo ""
        echo "📂 Fichiers ORA préparés :"
        echo "   ✓ index.html   - Interface web"
        echo "   ✓ style.css    - Styles"
        echo "   ✓ app.js       - Logique"
        echo "   ✓ logo.png     - Logo"
        echo ""
        echo "🌐 Pour tester :"
        echo "   1. Ouvrir 'index.html' dans votre navigateur"
        echo "   2. Ajouter des musiques/vidéos"
        echo "   3. Cliquer pour lire"
        echo ""
        echo "✨ Prêt à l'emploi - zéro dépendances !"
        ;;
    
    2)
        echo ""
        echo "📦 Installation de l'app Electron..."
        echo ""
        
        # Initialiser npm si nécessaire
        if [ ! -f "package.json" ]; then
            echo "📝 Création de package.json..."
            npm init -y
        fi
        
        # Installer Electron
        echo ""
        echo "⬇️  Installation de Electron (cela peut prendre quelques minutes)..."
        npm install --save-dev electron
        
        # Vérifier si electron-is-dev est nécessaire
        npm install --save-dev electron-is-dev
        
        echo ""
        echo "✅ Installation terminée !"
        echo ""
        echo "🚀 Pour lancer ORA :"
        echo "   npm start"
        echo ""
        echo "📦 Pour créer un exécutable :"
        echo "   npm install --save-dev electron-builder"
        echo "   npm run build"
        echo ""
        ;;
    
    *)
        echo "❌ Choix invalide"
        exit 1
        ;;
esac

echo ""
echo "================================"
echo "  Besoin d'aide ? Voir README.md"
echo "================================"
