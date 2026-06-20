const { app, BrowserWindow, Menu, ipcMain, dialog } = require('electron');
const path = require('path');



let mainWindow;


// Créer la fenêtre principale
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1100,
        height: 900,
        minWidth: 320,
        minHeight: 180,
        icon: path.join(__dirname, 'logo.png'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    const startUrl = `file://${path.join(__dirname, 'index.html')}`;
    mainWindow.loadURL(startUrl);

    // DevTools en dev
    //if (isDev) {
    //    mainWindow.webContents.openDevTools();
    // }

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

function createMenu() {
    const template = [
        {
            label: 'Fichier',
            submenu: [
                {
                    label: 'Quitter',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Édition',
            submenu: [
                { role: 'undo' },
                { role: 'redo' },
                { type: 'separator' },
                { role: 'cut' },
                { role: 'copy' },
                { role: 'paste' }
            ]
        },
        {
            label: 'Affichage',
            submenu: [
                { role: 'reload' },
                { role: 'forceReload' },
                { role: 'toggleDevTools' },
                { type: 'separator' },
                { role: 'resetZoom' },
                { role: 'zoomIn' },
                { role: 'zoomOut' },
                { type: 'separator' },
                { role: 'togglefullscreen' }
            ]
        },
        {
            label: 'Aide',
            submenu: [
                {
                    label: 'Procédure d’utilisation',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'Aide - ORA Play',
                            message: 'Comment utiliser ORA Play',
                            detail:
                                '1. Ajoutez vos musiques ou vidéos via le bouton +.\n' +
                                '2. Utilisez les contrôles ▶ ⏸ ⏮ ⏭.\n' +
                                '3. Ajustez le volume.\n' +
                                '4. Activez Shuffle ou Repeat.'
                        });
                    }
                },
                {
                    label: 'À propos de ORA Play',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'À propos de ORA Play',
                            message: 'ORA Play v1.1',
                            detail:
                                'Lecteur multimédia léger.\n' +
                                'Créé par Raoul Odessi AGBA\n' +
                                'Abidjan - Côte d’Ivoire\n' +
                                'Email: cyberagba6@gmail.com\n' +
                                'Téléphone: 07 68 96 22 33\n' +
                                'Developpeur Web et Mobile\n' +
                                'Site Web: https://ci-oraweb.com'
                        });
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}
// Événements Electron
app.on('ready', () => {
    createWindow();
    createMenu();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});

// Gérer les exceptions non attrapées
process.on('uncaughtException', (error) => {
    console.error('Exception non attrapée:', error);
});
