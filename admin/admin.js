// Admin panel JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Navigation tabs
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and contents
            navLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
            
            // Load data based on tab
            loadDataForTab(tabId);
        });
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
        if (confirm('Вы уверены, что хотите выйти?')) {
            // In a real implementation, this would call a logout endpoint
            alert('Вы успешно вышли из системы');
            window.location.href = '../index.html';
        }
    });
    
    // Modal functionality
    const modal = document.getElementById('requestModal');
    const closeModal = document.querySelector('.close');
    const spanClose = document.getElementsByClassName('close')[0];
    
    // Close modal when clicking on x
    if (spanClose) {
        spanClose.onclick = function() {
            modal.style.display = 'none';
        }
    }
    
    // Close modal when clicking outside of it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
    
    // Search functionality for requests
    const searchInput = document.getElementById('searchRequests');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterRequests(this.value);
        });
    }
    
    // Status filter for requests
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterRequestsByStatus(this.value);
        });
    }
    
    // Save settings
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', function() {
            alert('Настройки сохранены');
        });
    }
    
    // Load dashboard data initially
    loadDashboardData();
    
    // Load initial requests
    loadRequests();
});

// Load data based on active tab
function loadDataForTab(tabId) {
    switch(tabId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'requests':
            loadRequests();
            break;
        case 'projects':
            loadProjects();
            break;
        case 'users':
            loadUsers();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Load dashboard statistics
function loadDashboardData() {
    // In a real implementation, this would fetch data from the server
    // For demo purposes, we'll use mock data
    document.getElementById('totalRequests').textContent = '42';
    document.getElementById('newRequests').textContent = '5';
    document.getElementById('inProgress').textContent = '12';
    document.getElementById('completed').textContent = '25';
    
    // Update recent activity
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '';
    
    const activities = [
        'Новая заявка от Иванова И.И. (Веб-приложение для анализа данных)',
        'Статус проекта "Система управления курсами" изменен на "В работе"',
        'Добавлен новый проект "Лендинг для диплома по UX-дизайну"',
        'Клиент Петров П.П. обновил информацию о проекте',
        'Завершен проект "Интерактивная карта городского транспорта"'
    ];
    
    activities.forEach(activity => {
        const li = document.createElement('li');
        li.textContent = activity;
        activityList.appendChild(li);
    });
}

// Load requests data
function loadRequests() {
    // In a real implementation, this would fetch data from the server
    // For demo purposes, we'll create mock data
    const requests = [
        {
            id: 1,
            name: 'Иванов Иван',
            telegram: '@ivanov_ii',
            topic: 'Веб-приложение для анализа данных',
            date: '2026-01-25',
            status: 'new',
            technologies: ['JavaScript', 'React', 'Node.js'],
            deadline: '2026-05-15',
            budget: '25000'
        },
        {
            id: 2,
            name: 'Петрова Мария',
            telegram: '@petrova_mm',
            topic: 'Лендинг для диплома по UX-дизайну',
            date: '2026-01-26',
            status: 'in-progress',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            deadline: '2026-06-10',
            budget: '18000'
        },
        {
            id: 3,
            name: 'Сидоров Алексей',
            telegram: '@sidorov_aa',
            topic: 'Интерактивная система визуализации',
            date: '2026-01-27',
            status: 'completed',
            technologies: ['D3.js', 'Vue.js', 'Express'],
            deadline: '2026-04-20',
            budget: '32000'
        },
        {
            id: 4,
            name: 'Козлова Екатерина',
            telegram: '@kozlova_ek',
            topic: 'Мобильное приложение для образовательных целей',
            date: '2026-01-28',
            status: 'in-progress',
            technologies: ['React Native', 'Firebase'],
            deadline: '2026-07-05',
            budget: '28000'
        }
    ];
    
    const tableBody = document.getElementById('requestsTableBody');
    tableBody.innerHTML = '';
    
    requests.forEach(request => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${request.id}</td>
            <td>${request.name}</td>
            <td>${request.telegram}</td>
            <td>${request.topic}</td>
            <td>${request.date}</td>
            <td><span class="status-badge status-${request.status}">${getStatusText(request.status)}</span></td>
            <td class="actions-cell">
                <button class="btn-view" onclick="viewRequest(${request.id})">Просмотр</button>
                <button class="btn-edit" onclick="editRequest(${request.id})">Изменить</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Load projects data
function loadProjects() {
    // In a real implementation, this would fetch data from the server
    // For demo purposes, we'll create mock data
    const projects = [
        {
            id: 1,
            title: 'Лендинг для диплома по Data Science',
            client: 'Иванов И.И.',
            status: 'completed',
            image: '../images/project1.png',
            technologies: ['HTML', 'CSS', 'JavaScript', 'D3.js']
        },
        {
            id: 2,
            title: 'Многостраничник для диплома по Web-разработке',
            client: 'Петрова М.М.',
            status: 'in-progress',
            image: '../images/project2.png',
            technologies: ['HTML', 'CSS', 'JavaScript', 'React']
        },
        {
            id: 3,
            title: 'Интерактивный тренажер для диплома по образованию',
            client: 'Сидоров А.А.',
            status: 'new',
            image: '../images/project3.png',
            technologies: ['HTML', 'CSS', 'JavaScript', 'Canvas API']
        }
    ];
    
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <div class="project-card-content">
                <h3>${project.title}</h3>
                <p><strong>Клиент:</strong> ${project.client}</p>
                <p><strong>Статус:</strong> <span class="status-badge status-${project.status}">${getStatusText(project.status)}</span></p>
                <p><strong>Технологии:</strong> ${project.technologies.join(', ')}</p>
                <div class="actions-cell">
                    <button class="btn-view" onclick="viewProject(${project.id})">Просмотр</button>
                    <button class="btn-edit" onclick="editProject(${project.id})">Изменить</button>
                </div>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Load users data
function loadUsers() {
    // In a real implementation, this would fetch data from the server
    // For demo purposes, we'll create mock data
    const users = [
        {
            id: 1,
            name: 'Иванов Иван',
            telegram: '@ivanov_ii',
            email: 'ivanov@example.com',
            projects: 3,
            registrationDate: '2026-01-15'
        },
        {
            id: 2,
            name: 'Петрова Мария',
            telegram: '@petrova_mm',
            email: 'petrova@example.com',
            projects: 1,
            registrationDate: '2026-01-20'
        },
        {
            id: 3,
            name: 'Сидоров Алексей',
            telegram: '@sidorov_aa',
            email: 'sidorov@example.com',
            projects: 2,
            registrationDate: '2026-01-22'
        }
    ];
    
    const tableBody = document.getElementById('usersTableBody');
    tableBody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.telegram}</td>
            <td>${user.email}</td>
            <td>${user.projects}</td>
            <td>${user.registrationDate}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Load settings
function loadSettings() {
    // In a real implementation, this would fetch settings from the server
    // For demo purposes, we'll just initialize the form
    console.log('Settings loaded');
}

// View request details
function viewRequest(requestId) {
    // In a real implementation, this would fetch request details from the server
    // For demo purposes, we'll create mock data
    const request = {
        id: requestId,
        name: 'Иванов Иван',
        telegram: '@ivanov_ii',
        email: 'ivanov@example.com',
        topic: 'Веб-приложение для анализа данных',
        technologies: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        features: ['Адаптивная верстка', 'Интерактивные формы', 'Диаграммы и графики'],
        contentSource: 'Я предоставлю весь контент',
        deadline: '2026-05-15',
        budget: '25000',
        additionalInfo: 'Необходимо создать интерактивное веб-приложение для визуализации статистических данных.',
        referenceSites: 'https://example.com, https://demo-site.com',
        date: '2026-01-25',
        status: 'new'
    };
    
    const detailsDiv = document.getElementById('requestDetails');
    detailsDiv.innerHTML = `
        <div class="request-detail-item">
            <p class="request-detail-label">ID заявки:</p>
            <p class="request-detail-value">${request.id}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Имя:</p>
            <p class="request-detail-value">${request.name}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Telegram:</p>
            <p class="request-detail-value">${request.telegram}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Email:</p>
            <p class="request-detail-value">${request.email}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Тема диплома:</p>
            <p class="request-detail-value">${request.topic}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Ключевые технологии:</p>
            <p class="request-detail-value">${request.technologies.join(', ')}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Желаемый функционал:</p>
            <p class="request-detail-value">${request.features.join(', ')}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Источник контента:</p>
            <p class="request-detail-value">${request.contentSource}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Срок защиты:</p>
            <p class="request-detail-value">${request.deadline}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Бюджет:</p>
            <p class="request-detail-value">${request.budget} руб.</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Дополнительная информация:</p>
            <p class="request-detail-value">${request.additionalInfo}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Примеры сайтов:</p>
            <p class="request-detail-value">${request.referenceSites}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Дата создания:</p>
            <p class="request-detail-value">${request.date}</p>
        </div>
        <div class="request-detail-item">
            <p class="request-detail-label">Статус:</p>
            <p class="request-detail-value"><span class="status-badge status-${request.status}">${getStatusText(request.status)}</span></p>
        </div>
    `;
    
    // Set the status dropdown to the current status
    document.getElementById('statusChangeSelect').value = request.status;
    
    // Store request ID for update/delete operations
    document.getElementById('updateStatusBtn').onclick = function() {
        updateRequestStatus(request.id);
    };
    
    document.getElementById('deleteRequestBtn').onclick = function() {
        deleteRequest(request.id);
    };
    
    // Show modal
    document.getElementById('requestModal').style.display = 'block';
}

// Edit request
function editRequest(requestId) {
    alert(`Редактирование заявки с ID: ${requestId}`);
    // Implementation would go here
}

// View project
function viewProject(projectId) {
    alert(`Просмотр проекта с ID: ${projectId}`);
    // Implementation would go here
}

// Edit project
function editProject(projectId) {
    alert(`Редактирование проекта с ID: ${projectId}`);
    // Implementation would go here
}

// Update request status
function updateRequestStatus(requestId) {
    const newStatus = document.getElementById('statusChangeSelect').value;
    
    // In a real implementation, this would send a request to the server
    // For demo purposes, we'll just show an alert
    alert(`Статус заявки ${requestId} изменен на ${getStatusText(newStatus)}`);
    
    // Close modal
    document.getElementById('requestModal').style.display = 'none';
    
    // Reload requests
    loadRequests();
}

// Delete request
function deleteRequest(requestId) {
    if (confirm(`Вы уверены, что хотите удалить заявку с ID: ${requestId}?`)) {
        // In a real implementation, this would send a delete request to the server
        // For demo purposes, we'll just show an alert
        alert(`Заявка с ID: ${requestId} удалена`);
        
        // Close modal
        document.getElementById('requestModal').style.display = 'none';
        
        // Reload requests
        loadRequests();
    }
}

// Filter requests by search term
function filterRequests(searchTerm) {
    // In a real implementation, this would filter the table rows based on search term
    console.log('Filtering requests by:', searchTerm);
}

// Filter requests by status
function filterRequestsByStatus(status) {
    // In a real implementation, this would filter the table rows based on status
    console.log('Filtering requests by status:', status);
}

// Helper function to get status text
function getStatusText(status) {
    const statusMap = {
        'new': 'Новая',
        'in-progress': 'В работе',
        'completed': 'Завершена',
        'cancelled': 'Отменена'
    };
    
    return statusMap[status] || status;
}

console.log('Admin panel initialized successfully.');