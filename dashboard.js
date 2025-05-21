async function checkAdminAccess() {
    // Suppression de toute vérification de connexion pour test
    return true;
}

// Mock data pour les utilisateurs (à remplacer par l'API)
let users = [
    {
        id: 1,
        username: "admin",
        email: "admin@example.com",
        role: "Admin",
        createdAt: "2024-01-01"
    },
    {
        id: 2,
        username: "user1",
        email: "user1@example.com",
        role: "Client",
        createdAt: "2024-01-02"
    }
];

// Fonction pour charger les utilisateurs
function loadUsers() {
    const tbody = document.getElementById('userTableBody');
    const noUsersMessage = document.getElementById('noUsersMessage');
    
    tbody.innerHTML = '';
    
    if (users.length === 0) {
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
            <td>${user.createdAt}</td>
            <td>
                <button class="btn btn-edit action-btn" onclick="openEditModal(${user.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-delete action-btn" onclick="openDeleteModal(${user.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Fonction pour ouvrir le modal d'édition
function openEditModal(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('editUserId').value = user.id;
    document.getElementById('editUsername').value = user.username;
    document.getElementById('editEmail').value = user.email;
    document.getElementById('editRole').value = user.role;
    
    new bootstrap.Modal(document.getElementById('editUserModal')).show();
}

// Fonction pour ouvrir le modal de suppression
function openDeleteModal(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('deleteUserName').textContent = user.username;
    document.getElementById('confirmDeleteBtn').onclick = () => deleteUser(userId);
    
    new bootstrap.Modal(document.getElementById('deleteUserModal')).show();
}

// Fonction pour ajouter un utilisateur
function addUser(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    
    const newUser = {
        id: users.length + 1,
        username,
        email,
        role,
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    loadUsers();
    
    // Fermer le modal et réinitialiser le formulaire
    const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
    modal.hide();
    event.target.reset();
}

// Fonction pour modifier un utilisateur
function editUser(event) {
    event.preventDefault();
    
    const userId = parseInt(document.getElementById('editUserId').value);
    const username = document.getElementById('editUsername').value;
    const email = document.getElementById('editEmail').value;
    const role = document.getElementById('editRole').value;
    
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) return;
    
    users[userIndex] = {
        ...users[userIndex],
        username,
        email,
        role
    };
    
    loadUsers();
    
    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editUserModal'));
    modal.hide();
}

// Fonction pour supprimer un utilisateur
function deleteUser(userId) {
    users = users.filter(u => u.id !== userId);
    loadUsers();
    
    // Fermer le modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteUserModal'));
    modal.hide();
}

async function loadTemplates() {
    try {
        const response = await fetch('http://localhost:3000/api/templates');
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des templates');
        }
        const templates = await response.json();
        const tbody = document.getElementById('templateTableBody');
        tbody.innerHTML = '';

        templates.forEach(template => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${template.name}</td>
                <td>${template.category.charAt(0).toUpperCase() + template.category.slice(1)}</td>
                <td>${new Date(template.createdAt).toLocaleDateString('fr-FR')}</td>
                <td class="actions">
                    <button class="btn btn-action btn-edit" data-bs-toggle="modal" data-bs-target="#editTemplateModal" 
                            onclick="populateEditTemplateModal('${template._id}')">Modifier</button>
                    <button class="btn btn-action btn-delete" data-bs-toggle="modal" data-bs-target="#deleteTemplateModal" 
                            onclick="setDeleteTemplate('${template._id}', '${template.name}')">Supprimer</button>
                </td>`;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors du chargement des templates');
    }
}

function populateEditModal(id, username, email, role) {
    document.getElementById('editUserId').value = id;
    document.getElementById('editName').value = username;
    document.getElementById('editEmail').value = email;
    document.getElementById('editRole').value = role === 'Admin' ? 'Administrateur' : 'Utilisateur';
}

async function populateEditTemplateModal(id) {
    try {
        const response = await fetch(`http://localhost:3000/api/templates/${id}`);
        if (!response.ok) {
            throw new Error('Template non trouvé');
        }
        const template = await response.json();

        document.getElementById('editTemplateId').value = template._id;
        document.getElementById('editTemplateName').value = template.name;
        document.getElementById('editTemplateDescription').value = template.description;
        document.getElementById('editTemplateCategory').value = template.category;
        document.getElementById('editTemplateImage').value = template.image;
        document.getElementById('editTemplateFeatures').value = template.features.join('\n');
        document.getElementById('editTemplateVueVersion').value = template.config.vueVersion;
        document.getElementById('editTemplateRouter').checked = template.config.router;
        document.getElementById('editTemplatePinia').checked = template.config.pinia;
        document.getElementById('editTemplateTypescript').checked = template.config.typescript;
        document.getElementById('editTemplateEslint').checked = template.config.eslint;
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors du chargement du template');
    }
}

function setDeleteUser(id, username) {
    document.getElementById('deleteUserId').value = id;
    document.getElementById('deleteUserName').innerText = username;
}

function setDeleteTemplate(id, name) {
    document.getElementById('deleteTemplateId').value = id;
    document.getElementById('deleteTemplateName').innerText = name;
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    let isValid = true;
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        if (!input.value && input.required) {
            input.classList.add('is-invalid');
            isValid = false;
        } else if (input.type === 'url' && input.value && !/^(https?:\/\/[^\s$.?#].[^\s]*)$/.test(input.value)) {
            input.classList.add('is-invalid');
            isValid = false;
        } else if (input.id.includes('Features') && input.value.trim().split('\n').filter(f => f.trim()).length === 0) {
            input.classList.add('is-invalid');
            isValid = false;
        }
    });

    return isValid;
}

async function addTemplate() {
    if (!validateForm('addTemplateForm')) return;

    const name = document.getElementById('templateName').value;
    const description = document.getElementById('templateDescription').value;
    const category = document.getElementById('templateCategory').value;
    const image = document.getElementById('templateImage').value;
    const features = document.getElementById('templateFeatures').value.split('\n').filter(f => f.trim());
    const config = {
        vueVersion: document.getElementById('templateVueVersion').value,
        router: document.getElementById('templateRouter').checked,
        pinia: document.getElementById('templatePinia').checked,
        typescript: document.getElementById('templateTypescript').checked,
        eslint: document.getElementById('templateEslint').checked
    };

    try {
        const response = await fetch('http://localhost:3000/api/templates', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, description, category, image, features, config })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de l\'ajout du template');
        }
        alert('Template ajouté avec succès');
        document.querySelector('#addTemplateModal .btn-close').click();
        document.getElementById('addTemplateForm').reset();
        document.getElementById('templateRouter').checked = true;
        document.getElementById('templatePinia').checked = true;
        loadTemplates();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

async function saveTemplateChanges() {
    if (!validateForm('editTemplateForm')) return;

    const id = document.getElementById('editTemplateId').value;
    const name = document.getElementById('editTemplateName').value;
    const description = document.getElementById('editTemplateDescription').value;
    const category = document.getElementById('editTemplateCategory').value;
    const image = document.getElementById('editTemplateImage').value;
    const features = document.getElementById('editTemplateFeatures').value.split('\n').filter(f => f.trim());
    const config = {
        vueVersion: document.getElementById('editTemplateVueVersion').value,
        router: document.getElementById('editTemplateRouter').checked,
        pinia: document.getElementById('editTemplatePinia').checked,
        typescript: document.getElementById('editTemplateTypescript').checked,
        eslint: document.getElementById('editTemplateEslint').checked
    };

    try {
        const response = await fetch(`http://localhost:3000/api/templates/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, description, category, image, features, config })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de la modification du template');
        }
        alert('Template modifié avec succès');
        document.querySelector('#editTemplateModal .btn-close').click();
        loadTemplates();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

async function deleteTemplate() {
    const id = document.getElementById('deleteTemplateId').value;
    try {
        const response = await fetch(`http://localhost:3000/api/templates/${id}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de la suppression du template');
        }
        alert('Template supprimé avec succès');
        document.querySelector('#deleteTemplateModal .btn-close').click();
        loadTemplates();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    if (await checkAdminAccess()) {
        AOS.init();
        loadUsers();
        loadTemplates();
    }
});