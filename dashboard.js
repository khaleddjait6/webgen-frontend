async function checkAdminAccess() {
    const connectuser = localStorage.getItem('connectuser');
    if (!connectuser) {
        window.location.href = 'connecter.html';
        return false;
    }

    try {
        const userResponse = await fetch(`http://localhost:3000/api/user/${connectuser}`);
        if (!userResponse.ok) {
            throw new Error('Utilisateur non trouvé');
        }
        const user = await userResponse.json();
        if (user.role !== 'Admin') {
            alert('Accès refusé : vous devez être administrateur');
            window.location.href = 'index.html';
            return false;
        }
        return true;
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la vérification des autorisations');
        return false;
    }
}

async function loadUsers() {
    try {
        const response = await fetch('http://localhost:3000/api/users');
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des utilisateurs');
        }
        const users = await response.json();
        const tbody = document.querySelector('.user-table tbody');
        tbody.innerHTML = '';

        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.role === 'Admin' ? 'Administrateur' : 'Utilisateur'}</td>
                <td>${new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                <td class="actions">
                    <button class="btn btn-action btn-edit" data-bs-toggle="modal" data-bs-target="#editUserModal" 
                            onclick="populateEditModal('${user._id}', '${user.username}', '${user.email}', '${user.role}')">
                        Modifier
                    </button>
                    <button class="btn btn-action btn-delete" data-bs-toggle="modal" data-bs-target="#deleteUserModal" 
                            onclick="setDeleteUser('${user._id}', '${user.username}')">
                        Supprimer
                    </button>
                </td>`;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors du chargement des utilisateurs');
    }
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

async function addUser() {
    if (!validateForm('addUserForm')) return;

    const username = document.querySelector('#addUserModal #username').value;
    const email = document.querySelector('#addUserModal #email').value;
    const password = document.querySelector('#addUserModal #password').value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.querySelector('#addUserModal #email').classList.add('is-invalid');
        return;
    }
    if (password.length < 8) {
        document.querySelector('#addUserModal #password').classList.add('is-invalid');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, role: 'Client' })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de l\'ajout');
        }
        alert('Utilisateur ajouté avec succès');
        document.querySelector('#addUserModal .btn-close').click();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

async function saveUserChanges() {
    if (!validateForm('editUserForm')) return;

    const id = document.getElementById('editUserId').value;
    const username = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;
    const role = document.getElementById('editRole').value === 'Administrateur' ? 'Admin' : 'Client';

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('editEmail').classList.add('is-invalid');
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, role })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de la modification');
        }
        alert('Utilisateur modifié avec succès');
        document.querySelector('#editUserModal .btn-close').click();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
}

async function deleteUser() {
    const id = document.getElementById('deleteUserId').value;
    try {
        const response = await fetch(`http://localhost:3000/api/users/${id}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Erreur lors de la suppression');
        }
        alert('Utilisateur supprimé avec succès');
        document.querySelector('#deleteUserModal .btn-close').click();
        loadUsers();
    } catch (error) {
        console.error('Erreur:', error);
        alert(error.message);
    }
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