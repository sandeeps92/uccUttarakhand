// JavaScript for Admin Panel Functionality
document.addEventListener('DOMContentLoaded', function () {
    const fontBtns = document.querySelectorAll('.font-btn');
    const allElements = document.querySelectorAll('body *');
    const defaultFontSizes = new Map();

    // Store default font sizes of each element
    allElements.forEach(el => {
        const computedSize = window.getComputedStyle(el).fontSize;
        defaultFontSizes.set(el, parseFloat(computedSize)); // Store as number (px)
    });

    // Utility function to apply updated font size
    function updateFontSize(change) {
        allElements.forEach(el => {
            const baseSize = defaultFontSizes.get(el);
            el.style.fontSize = (baseSize + change) + 'px';
        });
    }

    // Remove inline styles and reset to default
    function resetFontSize() {
        allElements.forEach(el => {
            el.style.fontSize = '';
        });
    }

    fontBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            fontBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const size = this.dataset.size;

            if (size === 'small') {
                updateFontSize(-2);
                localStorage.setItem('fontSizeMode', 'small');
            } else if (size === 'medium') {
                resetFontSize();
                localStorage.setItem('fontSizeMode', 'medium');
            } else if (size === 'large') {
                updateFontSize(2);
                localStorage.setItem('fontSizeMode', 'large');
            }
        });
    });

    // Apply saved mode from localStorage
    const savedMode = localStorage.getItem('fontSizeMode');
    if (savedMode === 'small') {
        updateFontSize(-2);
        document.querySelector('[data-size="small"]').classList.add('active');
    } else if (savedMode === 'large') {
        updateFontSize(2);
        document.querySelector('[data-size="large"]').classList.add('active');
    } else {
        resetFontSize();
        document.querySelector('[data-size="medium"]').classList.add('active');
    }

    // Navigation Active State
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            this.closest('.nav-item').classList.add('active');
        });
    });

    // Service Card Hover Effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Apply Button Click Handlers
    const applyBtns = document.querySelectorAll('.apply-btn');
    applyBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            alert(`Redirecting to application form for: ${serviceName}`);
        });
    });

    // Table Sorting (Basic Implementation)
    const sortableHeaders = document.querySelectorAll('.status-table th i.fa-sort');
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function () {
            this.classList.toggle('fa-sort-up');
            this.classList.toggle('fa-sort-down');
            console.log('Sorting table...');
        });
    });

    // Search Functionality
    const searchIcons = document.querySelectorAll('.status-table th i.fa-search');
    searchIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            console.log('Opening search...');
        });
    });

    // Filter Functionality
    const filterIcons = document.querySelectorAll('.status-table th i.fa-filter');
    filterIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            console.log('Opening filter...');
        });
    });

    // User Profile Click
    const profile = document.querySelector('.user-profile');
    const dropdown = document.querySelector('.dropdown-logout');

    profile.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    });

    document.addEventListener('click', () => {
        dropdown.style.display = 'none';
    });

    dropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        alert('Logged out');
        // window.location.href = '/logout'; // replace with real logout
    });

    // View All Links
    const viewAllLinks = document.querySelectorAll('.view-all');
    viewAllLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const section = this.closest('section').querySelector('h1').textContent;
            console.log(`Viewing all ${section}...`);
        });
    });

    // Pagination Buttons
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            if (!this.disabled) {
                console.log('Navigating to next/previous page...');
            }
        });
    });

    // Page Size Selector
    const pageSize = document.querySelector('.page-size');
    if (pageSize) {
        pageSize.addEventListener('click', function () {
            console.log('Opening page size selector...');
        });
    }

    // Responsive Sidebar Toggle (for mobile)
    function createMobileToggle() {
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1001;
            background: var(--primary-blue);
            color: white;
            border: none;
            border-radius: 8px;
            padding: 10px;
            display: none;
            cursor: pointer;
        `;

        toggleBtn.addEventListener('click', function () {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('open');
        });

        document.body.appendChild(toggleBtn);

        if (window.innerWidth <= 768) {
            toggleBtn.style.display = 'block';
        }

        window.addEventListener('resize', function () {
            if (window.innerWidth <= 768) {
                toggleBtn.style.display = 'block';
            } else {
                toggleBtn.style.display = 'none';
                document.querySelector('.sidebar').classList.remove('open');
            }
        });
    }

    createMobileToggle();

    // Add loading states to buttons
    function addLoadingState(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        button.disabled = true;

        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }

    applyBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            addLoadingState(this);
        });
    });

    // Keyboard Navigation
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelector('.sidebar').classList.remove('open');
        }

        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            console.log('Opening global search...');
        }
    });

    // World Language Translation
    // function googleTranslateElementInit() {
    //     new google.translate.TranslateElement({ pageLanguage: 'en' }, 'google_translate_element');
    // }

    // Initialize tooltips
    function initTooltips() {
        const elements = document.querySelectorAll('[data-tooltip]');
        elements.forEach(element => {
            element.addEventListener('mouseenter', function () {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = this.dataset.tooltip;
                tooltip.style.cssText = `
                    position: absolute;
                    background: var(--text-primary);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 12px;
                    z-index: 1000;
                    pointer-events: none;
                `;

                document.body.appendChild(tooltip);

                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + 'px';
                tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
            });

            element.addEventListener('mouseleave', function () {
                const tooltip = document.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });
    }

    initTooltips();
});
