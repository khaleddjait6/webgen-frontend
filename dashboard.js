async function checkAdminAccess() {
    // Suppression de toute vérification de connexion pour test

    return true;
}

// Mock data pour les utilisateurs (à remplacer par l'API)


// Fonction pour charger les utilisateurs
// Fonction pour charger les utilisateurs depuis l'API
async function loadUsers() {
    const tbody = document.getElementById('userTableBody');
    const noUsersMessage = document.getElementById('noUsersMessage');

    tbody.innerHTML = '';
    let users;
    try {
        const token = JSON.parse(localStorage.getItem('token'))?.token;
        const response = await fetch('http://localhost:3000/auth/users', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des utilisateurs');
        }

         users = await response.json();

        if (!users || users.length === 0) {
            noUsersMessage.style.display = 'block';
            return;
        }

        noUsersMessage.style.display = 'none';

        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                <td>
                    <button class="btn btn-edit action-btn" onclick="openEditModal('${user._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-delete action-btn" onclick="openDeleteModal('${user._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erreur:', error);
        alert('Impossible de charger les utilisateurs.');
    }

}



document.addEventListener('DOMContentLoaded', async () => {
    console.log('here');

    if (await checkAdminAccess()) {
        AOS.init();
        loadUsers();
    }
});

// Ajouter un utilisateur via l'API
async function addUser(event) {
    event.preventDefault();
    const token = JSON.parse(localStorage.getItem('token'))?.token;

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    try {
        const response = await fetch('http://localhost:3000/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ username, email, password, role })
        });

        if (!response.ok) {
            throw new Error("Erreur lors de l'ajout de l'utilisateur");
        }

        alert('Utilisateur ajouté avec succès');
        const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
        modal.hide();
        document.getElementById('addUserForm').reset();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

// Modifier un utilisateur via l'API
async function editUser(event) {
    event.preventDefault();
    const token = JSON.parse(localStorage.getItem('token'))?.token;

    const userId = document.getElementById('editUserId').value;
    const username = document.getElementById('editUsername').value;
    const email = document.getElementById('editEmail').value;
    const role = document.getElementById('editRole').value;

    try {
        const response = await fetch(`http://localhost:3000/auth/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ username, email, role })
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la modification de l'utilisateur");
        }

        alert('Utilisateur modifié avec succès');
        const modal = bootstrap.Modal.getInstance(document.getElementById('editUserModal'));
        modal.hide();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

// Supprimer un utilisateur via l'API
async function deleteUser(userId) {
    const token = JSON.parse(localStorage.getItem('token'))?.token;

    try {
        const response = await fetch(`http://localhost:3000/auth/users/${userId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Erreur lors de la suppression de l'utilisateur");
        }

        alert('Utilisateur supprimé avec succès');
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteUserModal'));
        modal.hide();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

function openEditModal(userId) {
    const token = JSON.parse(localStorage.getItem('token'))?.token;

    fetch(`http://localhost:3000/auth/user/${userId}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
        .then(res => {
            if (!res.ok) throw new Error("Erreur lors du chargement de l'utilisateur");
            return res.json();
        })
        .then(user => {
            document.getElementById('editUserId').value = user._id;
            document.getElementById('editUsername').value = user.username;
            document.getElementById('editEmail').value = user.email;
            document.getElementById('editRole').value = user.role;

            new bootstrap.Modal(document.getElementById('editUserModal')).show();
        })
        .catch(error => {
            console.error('Erreur:', error);
            alert(error.message);
        });
}

function openDeleteModal(userId) {
    const token = JSON.parse(localStorage.getItem('token'))?.token;

    fetch(`http://localhost:3000/auth/user/${userId}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
        .then(res => {
            if (!res.ok) throw new Error("Erreur lors du chargement de l'utilisateur");
            return res.json();
        })
        .then(user => {
            document.getElementById('deleteUserName').textContent = user.username;
            document.getElementById('confirmDeleteBtn').onclick = () => deleteUser(user._id);
            new bootstrap.Modal(document.getElementById('deleteUserModal')).show();
        })
        .catch(error => {
            console.error('Erreur:', error);
            alert(error.message);
        });
}

// Ensure forms trigger the correct handlers
document.getElementById('addUserForm').addEventListener('submit', addUser);
document.getElementById('editUserForm').addEventListener('submit', editUser);