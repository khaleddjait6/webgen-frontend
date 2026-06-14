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
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/auth/users', {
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

            const usernameTd = document.createElement('td');
            usernameTd.textContent = user.username || '';
            tr.appendChild(usernameTd);

            const emailTd = document.createElement('td');
            emailTd.textContent = user.email || '';
            tr.appendChild(emailTd);

            const roleTd = document.createElement('td');
            roleTd.textContent = user.role || '';
            tr.appendChild(roleTd);

            const createdAtTd = document.createElement('td');
            createdAtTd.textContent = user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : '';
            tr.appendChild(createdAtTd);

            const actionsTd = document.createElement('td');

            const editButton = document.createElement('button');
            editButton.type = 'button';
            editButton.className = 'btn btn-edit action-btn';
            editButton.addEventListener('click', () => openEditModal(user.id));
            editButton.innerHTML = '<i class="fas fa-edit"></i>';
            actionsTd.appendChild(editButton);

            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'btn btn-delete action-btn';
            deleteButton.addEventListener('click', () => openDeleteModal(user.id));
            deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
            actionsTd.appendChild(deleteButton);

            tr.appendChild(actionsTd);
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
    const token = localStorage.getItem('token');

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    try {
        const csrfToken = await getCsrfToken();
        const response = await fetch('http://localhost:5000/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-CSRF-Token': csrfToken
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
    const token = localStorage.getItem('token');

    const userId = document.getElementById('editUserId').value;
    const username = document.getElementById('editUsername').value;
    const email = document.getElementById('editEmail').value;
    const role = document.getElementById('editRole').value;

    try {
        const csrfToken = await getCsrfToken();
        const response = await fetch(`http://localhost:5000/auth/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-CSRF-Token': csrfToken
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
    const token = localStorage.getItem('token');

    try {
        const csrfToken = await getCsrfToken();
        const response = await fetch(`http://localhost:5000/auth/users/${userId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'X-CSRF-Token': csrfToken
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
    const token = localStorage.getItem('token');

    fetch(`http://localhost:5000/auth/user/${userId}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
        .then(res => {
            if (!res.ok) throw new Error("Erreur lors du chargement de l'utilisateur");
            return res.json();
        })
        .then(user => {
            document.getElementById('editUserId').value = user.id;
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
    const token = localStorage.getItem('token');

    fetch(`http://localhost:5000/auth/user/${userId}`, {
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
            document.getElementById('confirmDeleteBtn').onclick = () => deleteUser(user.id);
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