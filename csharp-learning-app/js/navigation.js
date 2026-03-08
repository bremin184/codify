// Navigation utilities to highlight the correct sidebar link and handle pagination
document.addEventListener('DOMContentLoaded', () => {
    // Determine current page from URL
    const pathname = window.location.pathname;
    let pageName = pathname.substring(pathname.lastIndexOf('/') + 1);

    // Default to index or handle intro
    if (!pageName || pageName === '') {
        pageName = "index.html";
    }

    // Highlight active link in sidebar
    const sidebarLinks = document.querySelectorAll('.sidebar li a');
    sidebarLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref) {
            // Strip out relative path parameters for exact match check
            const linkPage = linkHref.substring(linkHref.lastIndexOf('/') + 1);
            if (linkPage === pageName) {
                link.classList.add('active');

                // Keep the active element in view by scrolling sidebar if necessary
                link.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                link.classList.remove('active');
            }
        }
    });

    // Hamburger menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Hide sidebar when a link is clicked
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('open');
            });
        });

        // Hide sidebar when clicking outside
        document.addEventListener('click', (event) => {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                sidebar.classList.remove('open');
            }
        });
    }
});
