async function dynamicHeader() {
    const token = JSON.parse(localStorage.getItem('token'))?.token;
    const connectuser = JSON.parse(localStorage.getItem('connectuser'))?.user;
    let navbarSupportedContent = '';
    let user = null;

    console.log('connectuser:', connectuser); // Débogage
    console.log('token:', token); // Débogage

    if (connectuser && token) {
        try {
            const response = await fetch(`http://localhost:3000/auth/user/${connectuser._id}`, {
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
                    <li class="nav-item mx-lg-3"><a class="nav-link" href="#templates">Ajout templates</a></li>
                    <li class="nav-item dropdown mx-lg-1">
                        <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="authDropdown" role="button" 
                           data-bs-toggle="dropdown" aria-expanded="false" style="transition: all 0.3s ease;">
                            <i class='bx bx-user-circle me-1' style="font-size: 1.4rem;"></i>
                            <span>Administrateur</span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end border-0 shadow-lg p-2" 
                            aria-labelledby="authDropdown" style="min-width: 220px; border-radius: 12px; margin-top: 10px;">
                            <li>
                                <a class="dropdown-item d-flex align-items-center py-2 px-3 rounded" 
                                   href="dashboard.html" style="transition: all 0.2s ease;">
                                    <i class='bx bx-tachometer me-2'></i>
                                    <div>
                                        <h6 class="mb-0">Tableau de bord</h6>
                                        <small class="text-muted">Gérer les utilisateurs</small>
                                    </div>
                                </a>
                            </li>
                            <li><hr class="dropdown-divider my-2"></li>
                            <li>
                                <a class="dropdown-item d-flex align-items-center py-2 px-3 rounded" 
                                   href="#logout" onclick="logout()" style="transition: all 0.2s ease;">
                                    <i class='bx bx-log-out me-2'></i>
                                    <div>
                                        <h6 class="mb-0">Déconnexion</h6>
                                        <small class="text-muted">Quitter la session</small>
                                    </div>
                                </a>
                            </li>
                        </ul>
                    </li>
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
    return user;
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
                const response = await fetch('http://localhost:3000/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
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