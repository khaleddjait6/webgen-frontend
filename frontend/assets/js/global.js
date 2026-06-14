// ── CSRF ─────────────────────────────────────────────────────────────────────
let _csrfToken = null;
async function getCsrfToken() {
    if (_csrfToken) return _csrfToken;
    try {
        const res = await fetch('http://localhost:5000/auth/csrf-token');
        const data = await res.json();
        _csrfToken = data.csrfToken;
    } catch (e) {
        console.error('Erreur récupération token CSRF:', e);
    }
    return _csrfToken;
}
// ─────────────────────────────────────────────────────────────────────────────

async function dynamicHeader() {
    const token = localStorage.getItem('token');
    const connectuserId = localStorage.getItem('connectuser');
    let navbarSupportedContent = '';
    let user = null;

    console.log('connectuserId:', connectuserId); // Débogage
    console.log('token:', token); // Débogage

    if (connectuserId && token) {
        try {
            const response = await fetch(`http://localhost:5000/auth/user/${encodeURIComponent(connectuserId)}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            if (response.ok) {
                user = await response.json();
                console.log('Utilisateur récupéré:', user); // Débogage
            } else {
                console.error('Erreur API:', response.status, response.statusText);
                localStorage.removeItem('connectuser');
                localStorage.removeItem('token');
            }
        } catch (error) {
            console.error('Erreur lors de la récupération de l\'utilisateur:', error.message);
            localStorage.removeItem('connectuser');
            localStorage.removeItem('token');
        }
    } else {
        console.log('Token ou connectuser manquant dans localStorage');
    }

    if (user && user.role === 'Client') {
        console.log('Affichage de la navbar Client');
        navbarSupportedContent = `
            <div class="collapse navbar-collapse ms-auto" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#features">Fonctionnalités</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#templates">Templates</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#how-it-works">Fonctionnement</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="historique.html">Historique</a></li>
                    <div id="authArea">
                        <li class="nav-item mx-lg-3" id="logoutMenu">
                            <button class="btn btn-outline-danger" id="logoutBtn" onclick="logout()">
                                <i class="bx bx-log-out me-1"></i> Déconnexion
                            </button>
                        </li>
                    </div>
                    <li class="nav-item ms-lg-4">
                        <a class="btn btn-outline-primary" href="#generator">Commencer</a>
                    </li>
                </ul>
            </div>`;
    } else if (user && user.role === 'Admin') {
        console.log('Affichage de la navbar Admin');
        navbarSupportedContent = `
            <div class="collapse navbar-collapse ms-auto" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="index.html">Accueil</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="gererlestemplates.html">Gestion des Templates</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="dashboard.html">Gerer les utilisateurs</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="historique.html">Historique</a></li>
                    <div id="authArea">
                        <li class="nav-item mx-lg-3" id="logoutMenu">
                            <button class="btn btn-outline-danger" id="logoutBtn" onclick="logout()">
                                <i class="bx bx-log-out me-1"></i> Déconnexion
                            </button>
                        </li>
                    </div>
                </ul>
            </div>`;
    } else {
        console.log('Affichage de la navbar par défaut (non connecté)');
        navbarSupportedContent = `
            <div class="collapse navbar-collapse ms-auto" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#features">Fonctionnalités</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#templates">Templates</a></li>
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#how-it-works">Fonctionnement</a></li>
                    <div id="authArea">
                        <li class="nav-item dropdown mx-lg-1" id="loginMenu">
                            <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="authDropdown" role="button"
                               data-bs-toggle="dropdown" aria-expanded="false">
                                <i class='bx bx-user-circle me-1' style="font-size: 1.4rem;"></i>
                                <span>Connexion</span>
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end border-0 shadow-lg p-2" aria-labelledby="authDropdown">
                                <li>
                                    <a class="dropdown-item d-flex align-items-center py-2 px-3 rounded" href="connecter.html">
                                        <i class='bx bx-log-in me-2'></i>
                                        <div>
                                            <h6 class="mb-0">Se connecter</h6>
                                            <small class="text-muted">Accéder à votre compte</small>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <hr class="dropdown-divider my-2">
                                </li>
                                <li>
                                    <a class="dropdown-item d-flex align-items-center py-2 px-3 rounded" href="creer.html">
                                        <i class='bx bx-user-plus me-2'></i>
                                        <div>
                                            <h6 class="mb-0">Créer un compte</h6>
                                            <small class="text-muted">Nouveau sur VueGen</small>
                                        </div>
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li class="nav-item mx-lg-3 d-none" id="logoutMenu">
                            <button class="btn btn-outline-danger" id="logoutBtn" onclick="logout()">
                                <i class="bx bx-log-out me-1"></i> Déconnexion
                            </button>
                        </li>
                    </div>
                    <li class="nav-item ms-lg-4">
                        <a class="btn btn-outline-primary" href="#generator">Commencer</a>
                    </li>
                </ul>
            </div>`;
    }

    document.getElementById('navbarSupportedContent').innerHTML = navbarSupportedContent;
    window.currentUser = user;
    return user;
}

function isUserLoggedIn() {
    return !!localStorage.getItem('token') && !!localStorage.getItem('connectuser');
}

async function fetchCurrentUser() {
    if (!isUserLoggedIn()) return null;
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('connectuser');

    try {
        const response = await fetch(`http://localhost:5000/auth/user/${encodeURIComponent(userId)}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            console.warn('Impossible de récupérer l\'utilisateur connecté');
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Erreur fetchCurrentUser:', error);
        return null;
    }
}

async function loadUserProfile() {
    const profileForm = document.getElementById('profileForm');
    if (!profileForm) return;

    if (!isUserLoggedIn()) {
        window.location.href = 'connecter.html';
        return;
    }

    const user = await fetchCurrentUser();
    if (!user) {
        return;
    }

    const summaryEmail = document.getElementById('summaryEmail');
    const summaryRole = document.getElementById('summaryRole');
    const profileCreatedAt = document.getElementById('profileCreatedAt');
    const summaryUserId = document.getElementById('summaryUserId');

    document.getElementById('fullName').value = user.fullName || '';
    document.getElementById('prenom').value = user.prenom || '';
    document.getElementById('email').value = user.email || '';
    if (summaryEmail) summaryEmail.textContent = user.email || '-';
    if (summaryRole) summaryRole.textContent = user.role || '-';
    if (profileCreatedAt) profileCreatedAt.textContent = user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : '-';
    if (summaryUserId) summaryUserId.textContent = user.id || '-';

    profileForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const saveProfileMessage = document.getElementById('saveProfileMessage');
        saveProfileMessage?.classList.add('d-none');

        try {
            const csrfToken = await getCsrfToken();
            const response = await fetch(`http://localhost:5000/auth/users/${encodeURIComponent(user.id)}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrfToken
                },
                body: JSON.stringify({
                    fullName: document.getElementById('fullName').value.trim(),
                    prenom: document.getElementById('prenom').value.trim(),
                    email: document.getElementById('email').value.trim()
                })
            });

            if (!response.ok) {
                throw new Error('Impossible de sauvegarder les modifications');
            }

            saveProfileMessage?.classList.remove('d-none');
            setTimeout(() => saveProfileMessage?.classList.add('d-none'), 3000);
        } catch (error) {
            console.error('Erreur lors de la mise à jour du profil:', error);
            alert('Impossible de mettre à jour votre profil pour le moment.');
        }
    });

    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', async function (event) {
            event.preventDefault();
            const passwordMessage = document.getElementById('passwordMessage');
            passwordMessage?.classList.add('d-none');

            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (!newPassword || newPassword !== confirmPassword) {
                alert('Les mots de passe ne correspondent pas.');
                return;
            }

            try {
                const csrfToken = await getCsrfToken();
                const response = await fetch(`http://localhost:5000/auth/users/${encodeURIComponent(user.id)}/password`, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json',
                        'X-CSRF-Token': csrfToken
                    },
                    body: JSON.stringify({
                        currentPassword,
                        newPassword
                    })
                });

                if (!response.ok) {
                    throw new Error('Impossible de changer le mot de passe');
                }

                passwordMessage?.classList.remove('d-none');
                setTimeout(() => passwordMessage?.classList.add('d-none'), 3000);
                passwordForm.reset();
            } catch (error) {
                console.error('Erreur lors du changement de mot de passe:', error);
                alert('Impossible de changer le mot de passe pour le moment.');
            }
        });
    }

    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', async function () {
            if (!confirm('Voulez-vous vraiment supprimer définitivement votre compte ?')) {
                return;
            }

            try {
                const csrfToken = await getCsrfToken();
                const response = await fetch(`http://localhost:5000/auth/users/${encodeURIComponent(user.id)}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json',
                        'X-CSRF-Token': csrfToken
                    }
                });

                if (!response.ok) {
                    throw new Error('Impossible de supprimer le compte');
                }

                logout();
            } catch (error) {
                console.error('Erreur lors de la suppression du compte:', error);
                alert('Impossible de supprimer votre compte pour le moment.');
            }
        });
    }
}

// Fonction de déconnexion
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('connectuser');
    window.location.href = 'index.html';
}

// Appeler la fonction au chargement de la page
document.addEventListener('DOMContentLoaded', dynamicHeader);

const form = document.getElementById('loginForm');
if (form) {
    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        
        let isValid = true;
        const errorMessage = document.getElementById('errorMessage');
        errorMessage.style.display = 'none';

        // Validate fields
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Show feedback
        const showFeedback = (element, isValid, message) => {
            const feedback = element.nextElementSibling;
            element.classList.remove('is-valid', 'is-invalid');
            feedback.style.display = 'none';
            if (!isValid) {
                element.classList.add('is-invalid');
                feedback.textContent = message;
                feedback.style.display = 'block';
            } else {
                element.classList.add('is-valid');
            }
        };

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        showFeedback(document.getElementById('email'), emailRegex.test(email), 'Veuillez entrer une adresse email valide');
        if (!emailRegex.test(email)) isValid = false;

        // Validate password
        showFeedback(document.getElementById('password'), !!password, 'Veuillez entrer un mot de passe');
        if (!password) isValid = false;

        if (isValid) {
            try {
                const csrfToken = await getCsrfToken();
                const response = await fetch('http://localhost:5000/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-Token': csrfToken
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password: password
                    })
                });

                const data = await response.json();
                console.log('Réponse de l\'API /auth/login:', data);

                if (!response.ok) {
                    // Gestion spécifique des erreurs selon le code HTTP
                    if (response.status === 404) {
                        errorMessage.textContent = 'Utilisateur non trouvé';
                    } else if (response.status === 401) {
                        errorMessage.textContent = 'Mot de passe incorrect';
                    } else {
                        errorMessage.textContent = data.message || 'Erreur de connexion';
                    }
                    errorMessage.style.display = 'block';
                    return;
                }

                // Vérifie que token et userId sont présents
                if (!data.token || !data.userId) {
                    errorMessage.textContent = 'Erreur : Réponse de l\'API incomplète';
                    errorMessage.style.display = 'block';
                    return;
                }

                // Stocke dans localStorage
                localStorage.setItem('token', data.token);
                localStorage.setItem('connectuser', data.userId);
                console.log('localStorage après stockage:', {
                    token: localStorage.getItem('token'),
                    connectuser: localStorage.getItem('connectuser')
                });

                // Mettre à jour la navigation avant la redirection
                await dynamicHeader();
                
                // Rediriger vers la page d'accueil
                window.location.replace('index.html');
            } catch (error) {
                console.error('Erreur réseau:', error.message);
                errorMessage.textContent = 'Erreur de connexion au serveur';
                errorMessage.style.display = 'block';
            }
        }
    });
}

// Fonction pour charger et afficher les templates
async function loadTemplates() {
    const templateGrid = document.getElementById('templateGrid');
    if (!templateGrid) return;

    let templates = [];
    try {
        const token = localStorage.getItem('token');
        const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
        const res = await fetch('http://localhost:5000/api/templates', { headers });
        if (res.ok) templates = await res.json();
    } catch (e) {
        console.error('Erreur chargement templates:', e);
    }

    const activeTemplates = templates.filter(t => t.active !== false);

    templateGrid.innerHTML = '';

    activeTemplates.forEach(template => {
        // Construction par DOM — aucune donnée utilisateur injectée dans innerHTML
        const col = document.createElement('div');
        col.className = 'col-md-4';
        col.setAttribute('data-aos', 'fade-up');
        col.dataset.category = (template.theme || '').toLowerCase();

        const card = document.createElement('div');
        card.className = 'template-card card h-100';

        const img = document.createElement('img');
        img.className = 'card-img-top';
        img.alt = template.name || '';
        // Accepte uniquement les URLs relatives ou https pour éviter javascript:
        const src = String(template.image || '');
        img.src = /^(https?:\/\/|\/)/.test(src) ? src : '';

        const body = document.createElement('div');
        body.className = 'card-body';

        const title = document.createElement('h5');
        title.className = 'card-title';
        title.textContent = template.name || '';

        const desc = document.createElement('p');
        desc.className = 'card-text';
        desc.textContent = template.description || '';

        const actions = document.createElement('div');
        actions.className = 'd-flex justify-content-between';

        const btnCustomize = document.createElement('button');
        btnCustomize.className = 'btn btn-primary btn-sm customize-template';
        btnCustomize.innerHTML = '<i class="fas fa-cogs me-2"></i> Personnaliser';
        btnCustomize.addEventListener('click', () => openCustomizeModal(template.id));

        const btnDownload = document.createElement('button');
        btnDownload.className = 'btn btn-outline-primary btn-sm download-template';
        btnDownload.innerHTML = '<i class="fas fa-download me-2"></i> Télécharger';
        btnDownload.addEventListener('click', () => handleTemplateDownload(template.id, template.name));

        actions.appendChild(btnCustomize);
        actions.appendChild(btnDownload);
        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(actions);
        card.appendChild(img);
        card.appendChild(body);
        col.appendChild(card);
        templateGrid.appendChild(col);
    });
}

// Fonction pour gérer le téléchargement des templates
async function handleTemplateDownload(templateId, templateName) {
    if (!isUserLoggedIn()) {
        alert('Veuillez vous connecter pour télécharger un template');
        window.location.href = 'connecter.html';
        return;
    }

    try {
        const savedTemplates = JSON.parse(localStorage.getItem('templates')) || [];
        const template = savedTemplates.find(t => t.id === parseInt(templateId));

        if (!template) {
            alert('Template non trouvé');
            return;
        }

        const connectuserId = localStorage.getItem('connectuser');
        const newProject = {
            id: Date.now(),
            name: templateName,
            creationDate: new Date().toISOString(),
            userId: connectuserId,
            options: {
                vueVersion: 3,
                router: true,
                pinia: true,
                typescript: template.features?.includes('TypeScript') || false,
                eslint: template.features?.includes('ESLint') || false,
                theme: template.theme || 'default'
            }
        };

        const userProjectsKey = 'vueProjects_' + connectuserId;
        const existingProjects = JSON.parse(localStorage.getItem(userProjectsKey)) || [];
        existingProjects.push(newProject);
        localStorage.setItem(userProjectsKey, JSON.stringify(existingProjects));

        const zip = new JSZip();
        const src = zip.folder('my-app/src');

        const mainJsContent = 'import { createApp } from \'vue\'\n' +
            'import App from \'./App.vue\'\n' +
            'import router from \'./router\'\n' +
            'import { createPinia } from \'pinia\'\n\n' +
            'const app = createApp(App)\n' +
            'app.use(createPinia())\n' +
            'app.use(router)\n' +
            'app.mount(\'#app\')';

        const appVueContent = '<template>\n' +
            '  <div class="app-container">\n' +
            '    <h1>{{ greeting }}</h1>\n' +
            '    <input v-model="userInput" placeholder="Type a new greeting" />\n' +
            '    <button @click="updateGreeting">Update Greeting</button>\n' +
            '    <p v-if="userInput" class="preview">Preview: {{ userInput }}</p>\n' +
            '  </div>\n' +
            '</template>\n\n' +
            '<script>\n' +
            'export default {\n' +
            '  name: \'App\',\n' +
            '  data() {\n' +
            '    return {\n' +
            '      greeting: \'Welcome to ' + templateName + '\',\n' +
            '      userInput: \'\'\n' +
            '    }\n' +
            '  },\n' +
            '  methods: {\n' +
            '    updateGreeting() {\n' +
            '      if (this.userInput) {\n' +
            '        this.greeting = this.userInput;\n' +
            '        this.userInput = \'\';\n' +
            '      }\n' +
            '    }\n' +
            '  }\n' +
            '}\n' +
            '</script>\n\n' +
            '<style>\n' +
            '.app-container {\n' +
            '  max-width: 800px;\n' +
            '  margin: 0 auto;\n' +
            '  padding: 2rem;\n' +
            '  text-align: center;\n' +
            '}\n' +
            '.preview {\n' +
            '  color: #666;\n' +
            '  font-style: italic;\n' +
            '}\n' +
            '</style>';

        const routerContent = 'import { createRouter, createWebHistory } from \'vue-router\'\n\n' +
            'const routes = [\n' +
            '  {\n' +
            '    path: \'/\',\n' +
            '    component: { template: \'<h2>Accueil</h2>\' }\n' +
            '  }\n' +
            ']\n\n' +
            'const router = createRouter({\n' +
            '  history: createWebHistory(),\n' +
            '  routes\n' +
            '})\n\n' +
            'export default router';

        src.file('main.js', mainJsContent);
        src.file('App.vue', appVueContent);

        const router = zip.folder('my-app/src/router');
        router.file('index.js', routerContent);

        const packageJson = {
            name: templateName.toLowerCase().replace(/\s+/g, '-'),
            version: "1.0.0",
            scripts: {
                dev: "vite",
                build: "vite build",
                preview: "vite preview"
            },
            dependencies: {
                vue: "^3.0.0",
                "vue-router": "^4.0.0",
                pinia: "^2.0.0"
            },
            devDependencies: {
                "@vitejs/plugin-vue": "^4.0.0",
                vite: "^4.0.0"
            }
        };

        zip.file('my-app/package.json', JSON.stringify(packageJson, null, 2));

        const blob = await zip.generateAsync({ type: "blob" });
        saveAs(blob, templateName.toLowerCase().replace(/\s+/g, '-') + '.zip');

        alert('Template téléchargé avec succès ! Vous pouvez le retrouver dans votre historique.');
    } catch (error) {
        console.error('Erreur lors du téléchargement:', error);
        alert('Une erreur est survenue lors du téléchargement du template');
    }
}

// Fonction pour ouvrir le modal de personnalisation
function openCustomizeModal(templateId) {
    if (!isUserLoggedIn()) {
        alert('Veuillez vous connecter pour personnaliser un template');
        window.location.href = 'connecter.html';
        return;
    }

    const savedTemplates = JSON.parse(localStorage.getItem('templates')) || [];
    const template = savedTemplates.find(t => t.id === parseInt(templateId));

    if (!template) {
        alert('Template non trouvé');
        return;
    }

    document.getElementById('templateName').textContent = template.name;
    document.getElementById('templateCommandPreview').textContent = 'npm create vue@latest ' + template.name.toLowerCase().replace(/\s+/g, '-') + ' --router --pinia';

    const customizeModal = new bootstrap.Modal(document.getElementById('customizeTemplateModal'));
    customizeModal.show();
}

// Charger les templates au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    dynamicHeader();
    loadTemplates();
    if (typeof loadUserProfile === 'function') loadUserProfile();
});