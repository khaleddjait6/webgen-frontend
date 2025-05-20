async function dynamicHeader() {
    const connectuser = localStorage.getItem('connectuser');
    let navbarSupportedContent = '';
    let user = null;

    if (connectuser) {
        try {
            // Interroger l'API pour récupérer les informations de l'utilisateur
            const response = await fetch(`http://localhost:3000/auth/user/${connectuser}`);
            if (response.ok) {
                user = await response.json();
            } else {
                console.error('Utilisateur non trouvé');
                localStorage.removeItem('connectuser'); // Supprime l'ID invalide
            }
        } catch (error) {
            console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        }
    }

    if (user && user.role === 'Client') {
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
                                   href="#dashboard" style="transition: all 0.2s ease;">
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
}

// Fonction de déconnexion
function logout() {
    localStorage.removeItem('connectuser');
    dynamicHeader(); // Rafraîchir la barre de navigation
    window.location.href = 'index.html'; // Rediriger vers la page d'accueil
}

// Appeler la fonction au chargement de la page
document.addEventListener('DOMContentLoaded', dynamicHeader);