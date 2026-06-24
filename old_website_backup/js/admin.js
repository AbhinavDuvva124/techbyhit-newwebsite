// ===== ADMIN PANEL JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function () {
    // Initialize default users if not present
    if (!localStorage.getItem('techbyhit_users')) {
        const defaultUsers = [
            {
                id: 'u_' + Date.now(),
                name: 'Super Admin',
                username: 'admin',
                email: 'admin@techbyhit.com',
                password: 'TechbyHIT@2024', // In a real app, hash this!
                role: 'super_admin',
                status: 'active',
                lastLogin: null
            }
        ];
        localStorage.setItem('techbyhit_users', JSON.stringify(defaultUsers));
        console.log('Default admin user initialized');
    }

    // Check if we're on login page or dashboard
    if (document.querySelector('.admin-login-container')) {
        initAdminLogin();
    } else if (document.querySelector('.admin-dashboard')) {
        initAdminDashboard();
    }
});

// ===== ADMIN LOGIN FUNCTIONALITY =====
function initAdminLogin() {
    console.log('Initializing Admin Login');

    // Toggle password visibility
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle eye icon
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }

    // Toggle between login and recovery forms
    const forgotPasswordLink = document.querySelector('.forgot-password');
    const backToLoginBtn = document.getElementById('backToLogin');
    const loginForm = document.getElementById('loginForm');
    const recoveryForm = document.getElementById('recoveryForm');

    if (forgotPasswordLink && recoveryForm && loginForm) {
        forgotPasswordLink.addEventListener('click', function (e) {
            e.preventDefault();
            loginForm.classList.remove('active');
            recoveryForm.style.display = 'block';
        });
    }

    if (backToLoginBtn && recoveryForm && loginForm) {
        backToLoginBtn.addEventListener('click', function (e) {
            e.preventDefault();
            recoveryForm.style.display = 'none';
            loginForm.classList.add('active');
        });
    }

    // Admin login form submission
    const loginFormEl = document.getElementById('adminLoginForm');
    if (loginFormEl) {
        loginFormEl.addEventListener('submit', function (e) {
            e.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const remember = document.querySelector('input[name="remember"]').checked;

            // Authenticate against localStorage
            const users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');
            const user = users.find(u => (u.username === username || u.email === username) && u.password === password);

            if (user) {
                if (user.status !== 'active') {
                    showAdminNotification('Account is ' + user.status, 'error');
                    return;
                }

                // Role Validation based on Tab
                const activeTab = document.querySelector('.login-tab.active');
                const loginType = activeTab ? activeTab.dataset.type : 'admin'; // Default to admin if no tabs found

                if (loginType === 'admin') {
                    if (user.role !== 'super_admin' && user.role !== 'admin') {
                        showAdminNotification('Access Denied: You do not have Admin privileges.', 'error');
                        return;
                    }
                } else {
                    // User Tab
                    // Optional: Restrict Admins from logging in here? 
                    // For now, let's allow them but maybe they see a different view? 
                    // Actually, let's just allow everyone in User tab, or maybe strictly non-admins?
                    // "admin will add user can only login to dash board"
                    // Let's assume User tab is for Managers/Clients.
                    // If an admin logs in here, they get logged in.
                }

                // Update last login
                user.lastLogin = new Date().toISOString();
                const userIndex = users.findIndex(u => u.id === user.id);
                users[userIndex] = user;
                localStorage.setItem('techbyhit_users', JSON.stringify(users));

                // Store login state
                if (remember) {
                    localStorage.setItem('adminRemember', 'true');
                    localStorage.setItem('adminUsername', username);
                } else {
                    localStorage.removeItem('adminRemember');
                    localStorage.removeItem('adminUsername');
                }

                sessionStorage.setItem('adminLoggedIn', 'true');
                sessionStorage.setItem('adminUser', JSON.stringify(user));

                // Show success message and redirect
                showAdminNotification('Login successful! Redirecting to dashboard...', 'success');

                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1500);
            } else {
                showAdminNotification('Invalid username or password', 'error');
            }
        });
    }

    // Password recovery form
    const recoveryFormEl = document.getElementById('passwordRecoveryForm');
    if (recoveryFormEl) {
        recoveryFormEl.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('recoveryEmail').value.trim();

            // In production, this would send a request to your server
            showAdminNotification('Password reset instructions sent to ' + email, 'success');

            // Reset form
            recoveryFormEl.reset();

            // Go back to login after delay
            setTimeout(() => {
                if (backToLoginBtn) backToLoginBtn.click();
            }, 3000);
        });
    }

    // Pre-fill username if remembered
    const rememberedUsername = localStorage.getItem('adminUsername');
    if (rememberedUsername && document.getElementById('username')) {
        document.getElementById('username').value = rememberedUsername;
        document.querySelector('input[name="remember"]').checked = true;
    }

    // Login Type Switcher
    window.switchLoginType = function (type) {
        // Update tabs
        document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
        document.querySelector(`.login-tab[data-type="${type}"]`).classList.add('active');

        // Update UI
        const title = document.getElementById('loginTitle');
        const subtitle = document.getElementById('loginSubtitle');
        const usernameLabel = document.querySelector('label[for="username"]');
        const usernameInput = document.getElementById('username');
        const submitBtn = document.querySelector('.btn-login');

        if (type === 'admin') {
            title.textContent = 'Admin Login';
            subtitle.textContent = 'Access the website management dashboard';
            usernameLabel.innerHTML = '<i class="fas fa-user-shield"></i> Admin Username';
            usernameInput.placeholder = 'Enter admin username';
            submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login as Admin';
        } else {
            title.textContent = 'User Login';
            subtitle.textContent = 'Access your project dashboard';
            usernameLabel.innerHTML = '<i class="fas fa-envelope"></i> Email Address';
            usernameInput.placeholder = 'Enter your email';
            submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login as User';
        }
    };
}

// ===== ADMIN DASHBOARD FUNCTIONALITY =====
function initAdminDashboard() {
    console.log('Initializing Admin Dashboard');

    // Check if user is logged in
    if (!sessionStorage.getItem('adminLoggedIn')) {
        window.location.href = 'admin-login.html';
        return;
    }

    // Initialize dashboard components
    initSidebarNavigation();
    initDashboardStats();
    initDataTables();
    initModalWindows();
    initLogoutFunctionality();
    initUserProfile();
    initUserManagement();
    initProjectManagement();
    initClientManagement();
    initPaymentManagement();
    initContentManagement();
    initSettingsManagement();
    initAnalyticsManagement();
    initMessagesManagement();
    initCalendarManagement();

    // Update dashboard with current data
    updateDashboardData();

    // Apply role-based permissions
    const currentUser = JSON.parse(sessionStorage.getItem('adminUser') || '{}');
    applyRolePermissions(currentUser);
}

function applyRolePermissions(user) {
    if (!user || user.role === 'super_admin' || user.role === 'admin') return;

    // For non-admin users (managers/users):

    // 1. Hide Sidebar items
    // Allowed: Dashboard, Projects, Payments
    const allowedSections = ['dashboard', 'projects', 'payments'];

    document.querySelectorAll('.sidebar-menu li a').forEach(link => {
        const href = link.getAttribute('href');
        const section = href ? href.substring(1) : '';

        // Hide if not in allowed list
        if (section && !allowedSections.includes(section) && section !== 'logout') {
            const li = link.parentElement;
            if (li) li.style.display = 'none';
        }
    });

    // 2. Hide "Add" buttons if they shouldn't create items (assuming users only view assigned tasks)
    // If requirement allows them to create, remove this.
    // "admin will add user can only login ... check there assigned project" -> implies Read Only or Update Status?
    // Usually they might need to update status, but maybe not create new projects.
    // Let's hide "Add Project" button for now.
    const addProjectBtn = document.querySelector('button[onclick="showProjectForm()"]');
    if (addProjectBtn) addProjectBtn.style.display = 'none';

    // Hide "Add Client" etc.
    // But they might not even see the Client tab based on allowedSections above.
}

// ===== SIDEBAR NAVIGATION =====
// ===== SIDEBAR NAVIGATION =====
function initSidebarNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');

    // Initial State Check:
    // This allows deep linking (e.g. reloading on #users)
    const currentHash = window.location.hash.substring(1) || 'dashboard';

    // Add event listeners
    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        const sectionId = href ? href.substring(1) : null;

        // Initial Active State
        if (sectionId === currentHash) {
            link.classList.add('active');
            // Ensure section is visible
            showSection(sectionId);
        } else {
            link.classList.remove('active');
        }

        link.addEventListener('click', function (e) {
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);

                // Update UI
                sidebarLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                showSection(targetId);

                // Close mobile menu on clicking a link (screen width check)
                if (window.innerWidth <= 992) {
                    window.toggleMobileMenu();
                }
            }
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.remove('active');
        sec.classList.add('d-none');
    });

    // Show target section
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('d-none');
        target.classList.add('active');
        // Update header logic
        updateHeader(sectionId);
        // Special case: if section needs data reload
        if (sectionId === 'users' && window.loadUsers) window.loadUsers();
        if (sectionId === 'projects' && window.loadProjects) window.loadProjects();
        if (sectionId === 'clients' && window.loadClients) window.loadClients();
        if (sectionId === 'payments' && window.loadPayments) window.loadPayments();
        if (sectionId === 'messages' && window.loadMessages) window.loadMessages();
    }
}

function updateHeader(section) {
    const titles = {
        dashboard: 'Dashboard Overview',
        analytics: 'Analytics & Reports',
        projects: 'Project Management',
        clients: 'Client Management',
        payments: 'Payment Management',
        content: 'Content Management',
        settings: 'System Settings',
        users: 'User Management',
        messages: 'Messages',
        calendar: 'Calendar'
    };

    const descriptions = {
        dashboard: 'Welcome back! Here\'s what\'s happening with your business today.',
        analytics: 'Track and analyze your website performance.',
        projects: 'Manage all your ongoing and upcoming projects.',
        clients: 'View and manage your client relationships.',
        payments: 'Track invoices and payments.',
        content: 'Create and manage website content.',
        settings: 'Configure system settings and preferences.',
        users: 'Manage user accounts and permissions.',
        messages: 'View and respond to customer messages.',
        calendar: 'Schedule and manage events.'
    };

    const titleEl = document.getElementById('sectionTitle');
    const descEl = document.getElementById('sectionDescription');

    if (titleEl) titleEl.textContent = titles[section] || 'Admin Panel';
    if (descEl) descEl.textContent = descriptions[section] || '';
}

// Mobile sidebar toggle
const sidebarToggle = document.getElementById('mobileMenuToggle');
if (sidebarToggle) {
    sidebarToggle.addEventListener('click', function () {
        window.toggleMobileMenu();
    });
}

// Make globally available for onclick
window.toggleMobileMenu = function () {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (sidebar) sidebar.classList.toggle('active');

    if (backdrop) backdrop.classList.toggle('active');
};

// ===== DASHBOARD STATISTICS =====
function initDashboardStats() {
    // Update stats with animation
    const statValues = document.querySelectorAll('.stat-value');

    statValues.forEach(stat => {
        const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        const prefix = stat.textContent.replace(/[0-9]/g, '');

        animateCounter(stat, target, prefix);
    });

    // Update stats periodically (simulating real-time updates)
    setInterval(() => {
        updateDashboardData();
    }, 30000); // Update every 30 seconds
}

function animateCounter(element, target, prefix = '') {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = prefix + Math.floor(current);
    }, 20);
}

// ===== DATA TABLES =====
function initDataTables() {
    // Initialize sortable tables
    const tables = document.querySelectorAll('.data-table');

    tables.forEach(table => {
        const headers = table.querySelectorAll('th[data-sortable]');

        headers.forEach(header => {
            header.style.cursor = 'pointer';

            header.addEventListener('click', function () {
                const column = this.cellIndex;
                const rows = Array.from(table.querySelectorAll('tbody tr'));
                const isAscending = !this.classList.contains('asc');

                // Reset other headers
                headers.forEach(h => {
                    h.classList.remove('asc', 'desc');
                });

                // Set current header state
                this.classList.toggle('asc', isAscending);
                this.classList.toggle('desc', !isAscending);

                // Sort rows
                rows.sort((a, b) => {
                    const aVal = a.cells[column].textContent.trim();
                    const bVal = b.cells[column].textContent.trim();

                    // Try to parse as numbers
                    const aNum = parseFloat(aVal.replace(/[^0-9.-]+/g, ''));
                    const bNum = parseFloat(bVal.replace(/[^0-9.-]+/g, ''));

                    if (!isNaN(aNum) && !isNaN(bNum)) {
                        return isAscending ? aNum - bNum : bNum - aNum;
                    }

                    // Otherwise sort as strings
                    return isAscending
                        ? aVal.localeCompare(bVal)
                        : bVal.localeCompare(aVal);
                });

                // Re-append sorted rows
                const tbody = table.querySelector('tbody');
                rows.forEach(row => tbody.appendChild(row));
            });
        });
    });
}

// ===== MODAL WINDOWS =====
function initModalWindows() {
    // Open modal triggers
    const modalTriggers = document.querySelectorAll('[data-modal-target]');

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function () {
            const targetId = this.getAttribute('data-modal-target');
            const modal = document.getElementById(targetId);

            if (modal) {
                openModal(modal);
            }
        });
    });

    // Close modal buttons
    const closeButtons = document.querySelectorAll('.modal-close, [data-modal-close]');

    closeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        });
    });

    // Close modal when clicking outside
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.active');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
}

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== LOGOUT FUNCTIONALITY =====
function initLogoutFunctionality() {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();

            // Show confirmation
            if (confirm('Are you sure you want to logout?')) {
                // Clear session
                sessionStorage.removeItem('adminLoggedIn');
                sessionStorage.removeItem('adminUser');

                // Redirect to login
                window.location.href = 'admin-login.html';
            }
        });
    }
}

// ===== USER PROFILE =====
function initUserProfile() {
    let currentUser = null;
    try {
        currentUser = JSON.parse(sessionStorage.getItem('adminUser'));
    } catch (e) {
        currentUser = { name: 'Admin User', role: 'admin' };
    }

    if (!currentUser) return;

    // Update names
    const userElements = document.querySelectorAll('.user-name, #userName');
    userElements.forEach(element => {
        element.textContent = currentUser.name || currentUser.username;
    });

    // Update role
    const roleEl = document.getElementById('userRoleDisplay');
    if (roleEl) {
        roleEl.textContent = formatRole(currentUser.role);
    }

    // Update avatar initials
    const avatar = document.querySelector('.user-avatar');
    if (avatar) {
        const name = currentUser.name || currentUser.username || 'A';
        const initials = name.charAt(0).toUpperCase();
        avatar.textContent = initials;
    }
}

function formatRole(role) {
    if (!role) return '';
    return role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// ===== USER MANAGEMENT MODULE =====
function initUserManagement() {
    const userSection = document.getElementById('users');
    if (!userSection) return;

    // Load users on initial load if section is active (or when clicked)
    loadUsers();

    // Attach event listener to section change to reload users if needed
    // (This is handled by the sidebar navigation logic mostly, but we can hook into it)

    // Save User Button
    window.saveUser = function () { // Expose globally for onclick
        const id = document.getElementById('userId').value;
        const name = document.getElementById('userNameInput').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const role = document.getElementById('userRole').value;
        const status = document.getElementById('userStatus').value;
        const password = document.getElementById('userPassword').value;

        if (!name || !email || !role) {
            showAdminNotification('Please fill in all required fields', 'warning');
            return;
        }

        const users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');

        if (id) {
            // Edit existing
            const index = users.findIndex(u => u.id === id);
            if (index !== -1) {
                users[index].name = name;
                users[index].email = email;
                users[index].role = role;
                users[index].status = status;
                if (password) users[index].password = password; // Only update if provided

                localStorage.setItem('techbyhit_users', JSON.stringify(users));
                showAdminNotification('User updated successfully', 'success');
            }
        } else {
            // Add new
            // Check if email/username exists
            if (users.some(u => u.email === email)) {
                showAdminNotification('User with this email already exists', 'error');
                return;
            }

            const newUser = {
                id: 'u_' + Date.now(),
                name: name,
                username: email.split('@')[0], // Generate username from email
                email: email,
                password: password || '12345678', // Default password if empty
                role: role,
                status: status || 'active',
                lastLogin: null
            };

            users.push(newUser);
            localStorage.setItem('techbyhit_users', JSON.stringify(users));
            showAdminNotification(`User added successfully. Default password: ${newUser.password}`, 'success');
        }

        hideUserForm();
        loadUsers();
    };

    // Delete User
    window.deleteUser = function () {
        const id = document.getElementById('userId').value;
        if (!id) return;

        if (confirm('Are you sure you want to delete this user? This cannot be undone.')) {
            let users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');

            // Prevent deleting yourself
            const currentUser = JSON.parse(sessionStorage.getItem('adminUser'));
            if (currentUser && currentUser.id === id) {
                showAdminNotification('You cannot delete your own account', 'error');
                return;
            }

            users = users.filter(u => u.id !== id);
            localStorage.setItem('techbyhit_users', JSON.stringify(users));

            showAdminNotification('User deleted successfully', 'success');
            hideUserForm();
            loadUsers();
        }
    };

    // UI Helpers
    window.showUserForm = function (userId = null) {
        // Switch to users section
        if (typeof showSection === 'function') showSection('users');

        // Update sidebar
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        const link = document.querySelector('.sidebar-menu a[href="#users"]');
        if (link) link.classList.add('active');

        const form = document.getElementById('userForm');
        const title = form.querySelector('h3');
        const deleteBtn = document.getElementById('deleteClientBtn');

        // Reset form
        document.getElementById('userId').value = '';
        document.getElementById('userNameInput').value = '';
        document.getElementById('userEmail').value = '';
        document.getElementById('userRole').value = '';
        document.getElementById('userStatus').value = 'active';
        document.getElementById('userPassword').value = '';

        if (userId) {
            title.textContent = 'Edit User';
            const users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');
            const user = users.find(u => u.id === userId);
            if (user) {
                document.getElementById('userId').value = user.id;
                document.getElementById('userNameInput').value = user.name;
                document.getElementById('userEmail').value = user.email;
                document.getElementById('userRole').value = user.role;
                document.getElementById('userStatus').value = user.status;
            }
        } else {
            title.textContent = 'Add User';
        }

        form.classList.remove('d-none');
        // Scroll to form
        form.scrollIntoView({ behavior: 'smooth' });
    };

    window.hideUserForm = function () {
        const form = document.getElementById('userForm');
        form.classList.add('d-none');
    };
}

function loadUsers() {
    const tbody = document.getElementById('usersList');
    if (!tbody) return;

    const users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');
    tbody.innerHTML = '';

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No users found</td></tr>';
        return;
    }

    users.forEach(user => {
        const tr = document.createElement('tr');
        const statusClass = user.status === 'active' ? 'status-active' : 'status-cancelled';

        tr.innerHTML = `
            <td>
                <div class="d-flex align-center gap-1">
                    <div class="user-avatar" style="width: 30px; height: 30px; font-size: 0.8rem;">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>${user.name}</div>
                </div>
            </td>
            <td>${user.email}</td>
            <td>${formatRole(user.role)}</td>
            <td><span class="status-badge ${statusClass}">${user.status}</span></td>
            <td>${user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}</td>
            <td>
                <button class="btn-icon" onclick="showUserForm('${user.id}')" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon" onclick="window.confirmDeleteUser('${user.id}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Helper for delete button in table to avoid closures issues if needed
window.confirmDeleteUser = function (id) {
    if (confirm('Are you sure you want to delete this user?')) {
        let users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');
        const currentUser = JSON.parse(sessionStorage.getItem('adminUser'));

        if (currentUser && currentUser.id === id) {
            showAdminNotification('You cannot delete your own account', 'error');
            return;
        }

        users = users.filter(u => u.id !== id);
        localStorage.setItem('techbyhit_users', JSON.stringify(users));
        showAdminNotification('User deleted successfully', 'success');
        loadUsers();
    }
};

// ===== PROJECT MANAGEMENT MODULE =====
function initProjectManagement() {
    if (!document.getElementById('projects')) return;
    loadProjects();

    window.saveProject = function () {
        const id = document.getElementById('projectId').value;
        const name = document.getElementById('projectName').value;
        const client = document.getElementById('projectClient').value;
        const service = document.getElementById('projectService').value;
        const status = document.getElementById('projectStatus').value;
        const budget = document.getElementById('projectBudget').value;
        const dueDate = document.getElementById('projectDueDate').value;

        // Validation with specific feedback
        if (!name) {
            showAdminNotification('Please enter a Project Name', 'warning');
            document.getElementById('projectName').focus();
            return;
        }
        if (!client) {
            // Check if clients exist
            const clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');
            if (clients.length === 0) {
                showAdminNotification('No clients found. Please add a Client first.', 'error');
                showClientForm(); // Guide user to add client
            } else {
                showAdminNotification('Please select a Client', 'warning');
                document.getElementById('projectClient').focus();
            }
            return;
        }
        if (!service) {
            showAdminNotification('Please select a Service Type', 'warning');
            document.getElementById('projectService').focus();
            return;
        }

        const projects = JSON.parse(localStorage.getItem('techbyhit_projects') || '[]');
        const project = {
            id: id || 'p_' + Date.now(),
            name, client, service, status, budget, dueDate,
            priority: document.getElementById('projectPriority').value,
            description: document.getElementById('projectDescription').value,
            startDate: document.getElementById('projectStartDate').value,
            assignedTo: document.getElementById('projectAssignee').value // Save assignment
        };

        if (id) {
            const index = projects.findIndex(p => p.id === id);
            if (index !== -1) projects[index] = project;
        } else {
            projects.push(project);
        }

        localStorage.setItem('techbyhit_projects', JSON.stringify(projects));
        showAdminNotification('Project saved successfully', 'success');
        hideProjectForm();
        loadProjects();
        updateDashboardData(); // Refresh stats
    };

    window.deleteProject = function () {
        const id = document.getElementById('projectId').value;
        if (confirm('Delete this project?')) {
            let projects = JSON.parse(localStorage.getItem('techbyhit_projects') || '[]');
            projects = projects.filter(p => p.id !== id);
            localStorage.setItem('techbyhit_projects', JSON.stringify(projects));
            showAdminNotification('Project deleted', 'success');
            hideProjectForm();
            loadProjects();
        }
    };

    window.showProjectForm = function (id = null) {
        // Switch to projects section if not active
        if (typeof showSection === 'function') showSection('projects');

        // Update sidebar active state
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        const link = document.querySelector('.sidebar-menu a[href="#projects"]');
        if (link) link.classList.add('active');

        document.getElementById('projectForm').classList.remove('d-none');
        document.getElementById('projectId').value = '';
        document.getElementById('deleteProjectBtn').classList.add('d-none');
        // Reset and populate clients dropdown
        populateClientDropdowns();
        populateAssigneeDropdown();

        if (id) {
            const projects = JSON.parse(localStorage.getItem('techbyhit_projects') || '[]');
            const p = projects.find(x => x.id === id);
            if (p) {
                document.getElementById('projectId').value = p.id;
                document.getElementById('projectName').value = p.name;
                document.getElementById('projectClient').value = p.client;
                document.getElementById('projectService').value = p.service;
                document.getElementById('projectStatus').value = p.status;
                document.getElementById('projectBudget').value = p.budget;
                document.getElementById('projectDueDate').value = p.dueDate;
                document.getElementById('projectStartDate').value = p.startDate;
                document.getElementById('projectPriority').value = p.priority;
                document.getElementById('projectDescription').value = p.description;
                // Assigned To
                if (document.getElementById('projectAssignee') && p.assignedTo) {
                    document.getElementById('projectAssignee').value = p.assignedTo;
                }

                document.getElementById('deleteProjectBtn').classList.remove('d-none');
                document.querySelector('#projectForm h3').textContent = 'Edit Project';
            }
        } else {
            document.querySelector('#projectForm h3').textContent = 'Add Project';
            document.getElementById('projectName').value = '';
            document.getElementById('projectAssignee').value = '';
            // ... clear others if needed
        }
        document.getElementById('projectForm').scrollIntoView({ behavior: 'smooth' });
    };

    window.hideProjectForm = function () {
        document.getElementById('projectForm').classList.add('d-none');
    };
}

function loadProjects() {
    const list = document.getElementById('projectsList');
    const dashboardTable = document.getElementById('projectsTableBody');
    // if (!list && !dashboardTable) return; // Wait, actually we might only have one or the other active logic

    let projects = JSON.parse(localStorage.getItem('techbyhit_projects') || '[]');

    // Filter by User Role
    const currentUser = JSON.parse(sessionStorage.getItem('adminUser') || '{}');
    if (currentUser.role !== 'super_admin' && currentUser.role !== 'admin') {
        // Show only projects assigned to this user
        projects = projects.filter(p => p.assignedTo === currentUser.id);
    }

    // Render Main Project List
    if (list) {
        list.innerHTML = '';
        if (projects.length === 0) {
            list.innerHTML = '<tr><td colspan="7" class="text-center">No projects found</td></tr>';
        } else {
            projects.forEach(p => {
                const tr = document.createElement('tr');
                // Check if user has permission to edit? 
                // Allowing edit for status updates.
                const userRole = currentUser.role;
                const canDelete = (userRole === 'super_admin' || userRole === 'admin');
                const deleteBtn = canDelete ?
                    `<button class="btn-icon" onclick="window.deleteProject('${p.id}')"><i class="fas fa-trash"></i></button>` : '';

                tr.innerHTML = `
                    <td>${p.id}</td>
                    <td>
                        <div class="d-flex align-center gap-1">
                            <div><strong>${p.name}</strong><br><small class="text-muted">${p.client}</small></div>
                        </div>
                    </td>
                    <td>${p.service}</td>
                    <td><span class="status-badge status-${p.status}">${p.status}</span></td>
                    <td>₹${p.budget}</td>
                    <td>${new Date(p.dueDate).toLocaleDateString()}</td>
                    <td>
                        <button class="btn-icon" onclick="showProjectForm('${p.id}')"><i class="fas fa-edit"></i></button>
                        ${deleteBtn}
                    </td>
                `;
                list.appendChild(tr);
            });
        }
    }

    // Render Dashboard Table (Recent Projects)
    if (dashboardTable) {
        dashboardTable.innerHTML = '';
        const recentProjects = [...projects].reverse().slice(0, 5);

        if (recentProjects.length === 0) {
            dashboardTable.innerHTML = '<tr><td colspan="6" class="text-center">No recent projects</td></tr>';
        } else {
            recentProjects.forEach(p => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${p.name}</td>
                    <td>${p.client}</td>
                    <td>${p.service}</td>
                    <td><span class="status-badge status-${p.status}">${p.status}</span></td>
                    <td>${new Date(p.dueDate).toLocaleDateString()}</td>
                    <td>
                        <button class="btn-sm btn-primary" onclick="showProjectForm('${p.id}')">View</button>
                    </td>
                `;
                dashboardTable.appendChild(tr);
            });
        }
    }
}




// ===== CLIENT MANAGEMENT MODULE =====
function initClientManagement() {
    if (!document.getElementById('clients')) return;
    loadClients();

    window.saveClient = function () {
        const id = document.getElementById('clientId').value;
        const company = document.getElementById('clientCompany').value;
        const contact = document.getElementById('clientContact').value;
        const email = document.getElementById('clientEmail').value;

        if (!company || !contact) {
            showAdminNotification('Company and Contact are required', 'warning');
            return;
        }

        const clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');
        const client = {
            id: id || 'c_' + Date.now(),
            company, contact, email,
            phone: document.getElementById('clientPhone').value,
            address: document.getElementById('clientAddress').value,
            status: document.getElementById('clientStatus').value,
            since: document.getElementById('clientSince').value
        };

        if (id) {
            const index = clients.findIndex(c => c.id === id);
            if (index !== -1) clients[index] = client;
        } else {
            clients.push(client);
        }

        localStorage.setItem('techbyhit_clients', JSON.stringify(clients));
        showAdminNotification('Client saved successfully', 'success');
        hideClientForm();
        loadClients();
        updateDashboardData();
    };

    window.deleteClient = function () {
        const id = document.getElementById('clientId').value;
        if (confirm('Delete this client?')) {
            let clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');
            clients = clients.filter(c => c.id !== id);
            localStorage.setItem('techbyhit_clients', JSON.stringify(clients));
            showAdminNotification('Client deleted', 'success');
            hideClientForm();
            loadClients();
        }
    };

    window.showClientForm = function (id = null) {
        // Switch to clients section
        if (typeof showSection === 'function') showSection('clients');

        // Update sidebar
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        const link = document.querySelector('.sidebar-menu a[href="#clients"]');
        if (link) link.classList.add('active');

        document.getElementById('clientForm').classList.remove('d-none');
        document.getElementById('clientId').value = '';
        document.getElementById('deleteClientBtn').classList.add('d-none');

        if (id) {
            const clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');
            const c = clients.find(x => x.id === id);
            if (c) {
                document.getElementById('clientId').value = c.id;
                document.getElementById('clientCompany').value = c.company;
                document.getElementById('clientContact').value = c.contact;
                document.getElementById('clientEmail').value = c.email;
                document.getElementById('clientPhone').value = c.phone;
                document.getElementById('clientAddress').value = c.address;
                document.getElementById('clientStatus').value = c.status;
                document.getElementById('clientSince').value = c.since;
                document.getElementById('deleteClientBtn').classList.remove('d-none');
                document.querySelector('#clientForm h3').textContent = 'Edit Client';
            }
        } else {
            document.querySelector('#clientForm h3').textContent = 'Add Client';
            document.getElementById('clientCompany').value = '';
            document.getElementById('clientSince').value = new Date().toISOString().split('T')[0];
        }
        document.getElementById('clientForm').scrollIntoView({ behavior: 'smooth' });
    };


    window.hideClientForm = function () {
        document.getElementById('clientForm').classList.add('d-none');
    };
}

function loadClients() {
    const list = document.getElementById('clientsList');
    if (!list) return;
    const clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');
    list.innerHTML = '';

    clients.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.company}</td>
            <td>${c.contact}</td>
            <td>${c.email}</td>
            <td>${c.phone}</td>
            <td><span class="status-badge status-${c.status}">${c.status}</span></td>
            <td>-</td> <!-- TODO: Count projects -->
            <td>
                <button class="btn-icon" onclick="showClientForm('${c.id}')"><i class="fas fa-edit"></i></button>
            </td>
        `;
        list.appendChild(tr);
    });
}

function populateClientDropdowns() {
    const selects = [document.getElementById('projectClient'), document.getElementById('paymentClient')];
    const clients = JSON.parse(localStorage.getItem('techbyhit_clients') || '[]');

    selects.forEach(select => {
        if (!select) return;
        const currentVal = select.value;

        if (clients.length === 0) {
            select.innerHTML = '<option value="">No clients found - Add a client first</option>';
            select.disabled = true;
        } else {
            select.innerHTML = '<option value="">Select Client</option>';
            clients.forEach(c => {
                // Use ID as value instead of company name for uniqueness, or use company if that's the intended logic
                // The current logic uses company name, so let's check saving logic. 
                // Ah, in saveProject we just save the value. If we want IDs, we should use IDs.
                // But the user might want to see the name.
                // Let's stick to company name for now to avoid breaking existing data structure unless we want to refactor.
                select.innerHTML += `<option value="${c.company}">${c.company}</option>`;
            });
            select.disabled = false;
        }

        // Restore value if possible
        if (currentVal && clients.some(c => c.company === currentVal)) {
            select.value = currentVal;
        }
    });
}

function populateAssigneeDropdown() {
    const select = document.getElementById('projectAssignee');
    if (!select) return;

    // Remember selection
    const currentVal = select.value;

    const users = JSON.parse(localStorage.getItem('techbyhit_users') || '[]');
    // Filter for admins and managers (or all users depending on requirement)
    // User requirement: "admin will add them into user to give access"
    // Assuming assigned to any active user
    const assignableUsers = users.filter(u => u.status === 'active');

    if (assignableUsers.length === 0) {
        select.innerHTML = '<option value="">No active users found</option>';
    } else {
        select.innerHTML = '<option value="">Select User</option>';
        assignableUsers.forEach(u => {
            select.innerHTML += `<option value="${u.id}">${u.name} (${formatRole(u.role)})</option>`;
        });
    }

    // Restore value
    if (currentVal) select.value = currentVal;
}

// ===== PAYMENT MANAGEMENT MODULE =====
function initPaymentManagement() {
    if (!document.getElementById('payments')) return;
    loadPayments();

    window.savePayment = function () {
        // Implementation for payments similar to others
        const id = document.getElementById('paymentId').value;
        const amount = document.getElementById('paymentAmount').value;
        // ... (simplified for brevity, assumes similar structure)
        showAdminNotification('Payment functionality is mocked for this demo', 'info');
        hidePaymentForm();
    };

    window.showPaymentForm = function () {
        // Switch to payments section
        if (typeof showSection === 'function') showSection('payments');

        // Update sidebar
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        const link = document.querySelector('.sidebar-menu a[href="#payments"]');
        if (link) link.classList.add('active');

        document.getElementById('paymentForm').classList.remove('d-none');
        populateClientDropdowns();
        document.getElementById('paymentForm').scrollIntoView({ behavior: 'smooth' });
    };

    window.hidePaymentForm = function () {
        document.getElementById('paymentForm').classList.add('d-none');
    };
}

function loadPayments() {
    // Mock data if empty
    const list = document.getElementById('paymentsList');
    if (!list) return;
    // ... just placeholder
}

// ===== CONTENT MANAGEMENT MODULE =====
function initContentManagement() {
    window.showContentForm = () => document.getElementById('contentForm').classList.remove('d-none');
    window.hideContentForm = () => document.getElementById('contentForm').classList.add('d-none');
    window.saveContent = () => {
        showAdminNotification('Content saved (mock)', 'success');
        hideContentForm();
    };
    window.loadContent = () => showAdminNotification('Content refreshed', 'info');
}

// ===== SETTINGS & ANALYTICS =====
function initSettingsManagement() {
    window.saveSettings = () => showAdminNotification('General settings saved', 'success');
    window.saveEmailSettings = () => showAdminNotification('Email settings saved', 'success');
    window.saveSecuritySettings = () => showAdminNotification('Security settings saved', 'success');
}

function initAnalyticsManagement() {
    window.loadAnalytics = () => {
        const placeholder = document.getElementById('analyticsChart');
        if (placeholder) placeholder.innerHTML = '<div style="display:flex;justify-content:center;align-items:center;height:100%;color:#aaa;">Chart Visualizations Placeholder</div>';
    };
    window.exportAnalytics = () => showAdminNotification('Exporting analytics data...', 'info');
    window.saveAnalyticsSettings = () => showAdminNotification('Analytics settings saved', 'success');

    // Initial load
    if (document.getElementById('analyticsChart')) window.loadAnalytics();
}

// ===== MESSAGES MODULE =====
function initMessagesManagement() {
    if (!document.getElementById('messages')) return;
    loadMessages();

    // Filter listener
    const filter = document.getElementById('messageFilter');
    if (filter) filter.addEventListener('change', loadMessages);
}

function loadMessages() {
    const list = document.getElementById('messagesList');
    if (!list) return;

    let messages = JSON.parse(localStorage.getItem('techbyhit_messages') || '[]');
    // Seed if empty
    if (messages.length === 0) {
        messages = [
            { id: 1, from: 'John Customer', email: 'john@example.com', subject: 'Website Inquiry', status: 'unread', date: new Date().toISOString() }
        ];
        localStorage.setItem('techbyhit_messages', JSON.stringify(messages));
    }

    const filter = document.getElementById('messageFilter') ? document.getElementById('messageFilter').value : 'all';

    list.innerHTML = '';

    const filtered = messages.filter(m => filter === 'all' || m.status === filter);

    filtered.forEach(m => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${m.from}</td>
            <td>${m.subject}</td>
            <td>${new Date(m.date).toLocaleDateString()}</td>
            <td><span class="status-badge status-${m.status}">${m.status}</span></td>
            <td>
                <button class="btn-icon" onclick="viewMessage('${m.id}')"><i class="fas fa-eye"></i></button>
            </td>
        `;
        list.appendChild(tr);
    });

    const unread = messages.filter(m => m.status === 'unread').length;
    if (document.getElementById('unreadCount')) document.getElementById('unreadCount').textContent = `${unread} Unread`;
}

window.viewMessage = function (id) {
    alert('Message view mocked. ID: ' + id);
};


// ===== CALENDAR MODULE =====
let calendarDate = new Date();

function initCalendarManagement() {
    if (!document.getElementById('calendar')) return;
    generateCalendar();

    // Globalize nav functions
    window.prevMonth = function () {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        generateCalendar();
    };
    window.nextMonth = function () {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        generateCalendar();
    };
}

function generateCalendar() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    if (document.getElementById('currentMonth')) {
        document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    }

    grid.innerHTML = '';

    // Headers
    ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
        const d = document.createElement('div');
        d.textContent = day;
        d.style.textAlign = 'center';
        d.style.fontWeight = 'bold';
        d.style.backgroundColor = '#f8f9fa';
        grid.appendChild(d);
    });

    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    // Empty slots
    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement('div'));
    }

    // Days
    const today = new Date();
    for (let day = 1; day <= lastDay; day++) {
        const d = document.createElement('div');
        d.textContent = day;
        d.style.padding = '10px';
        d.style.border = '1px solid #eee';
        d.style.textAlign = 'center';

        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            d.style.backgroundColor = '#007BFF';
            d.style.color = '#fff';
        }

        grid.appendChild(d);
    }
}

// ===== FEEDBACK MODULE =====
window.showFeedbackModal = function () {
    const modal = document.getElementById('feedbackModal');
    if (modal) {
        modal.classList.remove('d-none');
        modal.classList.add('active'); // Ensure active class is handled if used by CSS
    }
};

window.closeFeedbackModal = function () {
    const modal = document.getElementById('feedbackModal');
    if (modal) {
        modal.classList.add('d-none');
        modal.classList.remove('active');
        // Reset form
        document.getElementById('feedbackDescription').value = '';
    }
};

window.submitFeedback = function () {
    const type = document.getElementById('feedbackType').value;
    const desc = document.getElementById('feedbackDescription').value;

    if (!desc) {
        showAdminNotification('Please provide a description', 'warning');
        return;
    }

    // In a real app, this would initiate an API call
    console.log('Feedback submitted:', { type, desc });

    showAdminNotification('Thank you for your feedback!', 'success');
    closeFeedbackModal();
};

// ===== DASHBOARD DATA UPDATES =====
function updateDashboardData() {
    // Simulate API call to update dashboard data
    const stats = {
        leads: Math.floor(Math.random() * 50) + 200,
        revenue: Math.floor(Math.random() * 10000) + 50000,
        projects: Math.floor(Math.random() * 10) + 45,
        clients: Math.floor(Math.random() * 5) + 95
    };

    // Update stat cards
    document.querySelectorAll('.stat-value').forEach(stat => {
        const card = stat.closest('.stat-card');

        if (card.classList.contains('leads')) {
            stat.textContent = stats.leads;
        } else if (card.classList.contains('revenue')) {
            stat.textContent = '₹' + stats.revenue.toLocaleString();
        } else if (card.classList.contains('projects')) {
            stat.textContent = stats.projects;
        } else if (card.classList.contains('clients')) {
            stat.textContent = stats.clients;
        }
    });

    // Update activity feed (simulated)
    const activities = [
        { icon: 'login', title: 'User Login', desc: 'Admin logged into the system', time: 'Just now' },
        { icon: 'payment', title: 'Payment Received', desc: 'New payment from client #245', time: '5 minutes ago' },
        { icon: 'project', title: 'Project Updated', desc: 'Case study added to portfolio', time: '1 hour ago' },
        { icon: 'update', title: 'System Update', desc: 'Security patches applied', time: '2 hours ago' }
    ];

    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        // Only update if empty or needs refresh
        if (!activityList.children.length) {
            activities.forEach(activity => {
                const item = document.createElement('li');
                item.className = 'activity-item';
                item.innerHTML = `
                    <div class="activity-icon ${activity.icon}">
                        <i class="fas fa-${activity.icon === 'login' ? 'sign-in-alt' : activity.icon}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${activity.title}</div>
                        <div class="activity-desc">${activity.desc}</div>
                        <div class="activity-time">${activity.time}</div>
                    </div>
                `;
                activityList.appendChild(item);
            });
        }
    }
}

// ===== NOTIFICATION SYSTEM =====
function showAdminNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.admin-notification');
    if (existing) {
        existing.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `admin-notification notification-${type}`;
    notification.textContent = message;

    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${getNotificationColor(type)};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    // Add animation styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(styles);
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#28A745';
        case 'error': return '#DC3545';
        case 'warning': return '#FFC107';
        case 'info': return '#17A2B8';
        default: return '#0F1B37';
    }
}

// ===== UTILITY FUNCTIONS =====

// Export data function
function exportTableData(tableId, filename = 'export.csv') {
    const table = document.getElementById(tableId);
    if (!table) return;

    const rows = table.querySelectorAll('tr');
    const csv = [];

    rows.forEach(row => {
        const rowData = [];
        const cells = row.querySelectorAll('th, td');

        cells.forEach(cell => {
            rowData.push(`"${cell.textContent.trim()}"`);
        });

        csv.push(rowData.join(','));
    });

    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Print functionality
function printTable(tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Print Table</title>
                <style>
                    body { font-family: Arial, sans-serif; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                </style>
            </head>
            <body>
                ${table.outerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Search functionality for tables
function initTableSearch(inputId, tableId) {
    const searchInput = document.getElementById(inputId);
    const table = document.getElementById(tableId);

    if (!searchInput || !table) return;

    searchInput.addEventListener('keyup', function () {
        const filter = this.value.toLowerCase();
        const rows = table.querySelectorAll('tbody tr');

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdminLogin);
} else {
    initAdminLogin();
}
// End of Admin JS
