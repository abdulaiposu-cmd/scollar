document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');

    function safeQuery(selector) {
        return document.querySelector(selector);
    }

    function showAlert(message) {
        console.log(message);
        alert(message);
    }

    function scrollToSection(selector) {
        const target = safeQuery(selector);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const searchButton = safeQuery('.btn-search');
    const viewAllButton = safeQuery('.btn-view-all');
    const getStartedButton = safeQuery('.btn-get-started');
    const exploreButton = safeQuery('.btn-explore');
    const accountButton = safeQuery('.btn-account');
    const profileButton = safeQuery('.btn-profile');
    const logoutButton = safeQuery('.btn-logout');
    const loginButton = safeQuery('.btn-login');
    const signupButton = safeQuery('.btn-signup');
    const profileActions = safeQuery('.profile-actions');
    const profileGreeting = safeQuery('.profile-greeting');
    const authModal = safeQuery('#auth-modal');
    const authTitle = safeQuery('#auth-modal-title');
    const authClose = safeQuery('.modal-close');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const loginForm = safeQuery('#login-form');
    const signupForm = safeQuery('#signup-form');
    const profileModal = safeQuery('#profile-modal');
    const profileClose = safeQuery('.profile-modal-close');
    const profileForm = safeQuery('#profile-form');

    let currentUser = null;

    function updateUserStatus() {
        const loggedIn = Boolean(currentUser);

        if (loginButton) loginButton.classList.toggle('hidden', loggedIn);
        if (signupButton) signupButton.classList.toggle('hidden', loggedIn);
        if (profileActions) profileActions.classList.toggle('hidden', !loggedIn);

        if (loggedIn && profileGreeting) {
            profileGreeting.textContent = 'Hi, ' + (currentUser.name || 'Scholar');
        }
    }

    function setAuthView(view) {
        if (!authModal || !authTitle) return;
        authModal.classList.remove('hidden');
        authModal.setAttribute('aria-hidden', 'false');
        authTitle.textContent = view === 'signup' ? 'Create an Account' : 'Login to Your Account';

        toggleButtons.forEach(button => {
            button.classList.toggle('active', button.dataset.form === view);
        });

        if (loginForm) loginForm.classList.toggle('active', view === 'login');
        if (signupForm) signupForm.classList.toggle('active', view === 'signup');
    }

    function closeAuthModal() {
        if (!authModal) return;
        authModal.classList.add('hidden');
        authModal.setAttribute('aria-hidden', 'true');
    }

    function openProfileModal() {
        if (!profileModal || !currentUser) return;
        profileModal.classList.remove('hidden');
        profileModal.setAttribute('aria-hidden', 'false');

        safeQuery('#profile-name').value = currentUser.name || '';
        safeQuery('#profile-email').value = currentUser.email || '';
        safeQuery('#profile-bio').value = currentUser.bio || '';
    }

    function closeProfileModal() {
        if (!profileModal) return;
        profileModal.classList.add('hidden');
        profileModal.setAttribute('aria-hidden', 'true');
    }

    function createMockUser(name, email) {
        return {
            name: name || (email ? email.split('@')[0] : 'Scholar'),
            email: email || '',
            bio: ''
        };
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (!href || href === '#') {
                return;
            }

            scrollToSection(href);
        });
    });

    window.addEventListener('scroll', function() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });

    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const inputs = document.querySelectorAll('.input-group input');
            const country = inputs[0]?.value.trim();
            const studyLevel = inputs[1]?.value.trim();
            const field = inputs[2]?.value.trim();

            if (country || studyLevel || field) {
                showAlert('Searching for: ' +
                    (country || 'Any country') + ', ' +
                    (studyLevel || 'Any level') + ', ' +
                    (field || 'Any field'));
            } else {
                showAlert('Please enter at least one search criteria.');
            }
        });
    }

    document.querySelectorAll('.btn-view-details').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.scholarship-card');
            if (!card) return;
            const title = card.querySelector('.scholarship-title')?.textContent || 'Scholarship';
            const issuer = card.querySelector('.issuing-body')?.textContent || 'Unknown issuer';
            const location = card.querySelector('.location')?.textContent || 'Unknown location';
            const deadline = card.querySelector('.deadline')?.textContent || 'Unknown deadline';
            const funding = card.querySelector('.funding-type')?.textContent || 'Funding info not available';

            showAlert('Scholarship Details:\n' +
                title + '\n' +
                issuer + '\n' +
                location + '\n' +
                deadline + '\n' +
                funding + '\n\n(Details view would be implemented here)');
        });
    });

    if (viewAllButton) {
        viewAllButton.addEventListener('click', function() {
            showAlert('Viewing all scholarships (would navigate to the full scholarships page).');
        });
    }

    if (getStartedButton) {
        getStartedButton.addEventListener('click', function() {
            setAuthView('signup');
        });
    }

    if (exploreButton) {
        exploreButton.addEventListener('click', function() {
            scrollToSection('#scholarships');
        });
    }

    if (accountButton) {
        accountButton.addEventListener('click', function() {
            setAuthView('signup');
        });
    }

    if (loginButton) {
        loginButton.addEventListener('click', function() {
            setAuthView('login');
        });
    }

    if (signupButton) {
        signupButton.addEventListener('click', function() {
            setAuthView('signup');
        });
    }

    if (profileButton) {
        profileButton.addEventListener('click', openProfileModal);
    }

    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            currentUser = null;
            updateUserStatus();
            showAlert('You have logged out.');
        });
    }

    if (authClose) {
        authClose.addEventListener('click', closeAuthModal);
    }

    if (authModal) {
        authModal.addEventListener('click', function(event) {
            if (event.target === authModal) {
                closeAuthModal();
            }
        });
    }

    if (profileClose) {
        profileClose.addEventListener('click', closeProfileModal);
    }

    if (profileModal) {
        profileModal.addEventListener('click', function(event) {
            if (event.target === profileModal) {
                closeProfileModal();
            }
        });
    }

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            setAuthView(this.dataset.form);
        });
    });

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const email = safeQuery('#login-email')?.value.trim();
            currentUser = createMockUser(null, email);
            updateUserStatus();
            showAlert('Logged in as ' + (email || 'user') + '.');
            closeAuthModal();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const name = safeQuery('#signup-name')?.value.trim();
            const email = safeQuery('#signup-email')?.value.trim();
            currentUser = createMockUser(name, email);
            updateUserStatus();
            showAlert('Account created for ' + (currentUser.name || 'new user') + '.');
            closeAuthModal();
        });
    }

    if (profileForm) {
        profileForm.addEventListener('submit', function(event) {
            event.preventDefault();
            if (!currentUser) return;

            currentUser.name = safeQuery('#profile-name')?.value.trim() || currentUser.name;
            currentUser.email = safeQuery('#profile-email')?.value.trim() || currentUser.email;
            currentUser.bio = safeQuery('#profile-bio')?.value.trim() || currentUser.bio;

            updateUserStatus();
            showAlert('Profile updated successfully.');
            closeProfileModal();
        });
    }

    document.querySelectorAll('.scholarship-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    document.querySelectorAll('.input-group input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchButton?.click();
            }
        });
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    updateUserStatus();
});
