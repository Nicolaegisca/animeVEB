document.addEventListener('DOMContentLoaded', function () {

    var sidebar = document.querySelector('.sidebar');
    var menuButton = document.querySelector('.navbar-menu-toggle');
    var closeButton = document.querySelector('.sidebar-close');
    var overlay = document.querySelector('.sidebar-overlay');

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove('open');
        }
        document.body.classList.remove('sidebar-open');
    }

    if (menuButton && sidebar) {
        menuButton.addEventListener('click', function () {
            sidebar.classList.add('open');
            document.body.classList.add('sidebar-open');
        });
    }

    if (closeButton) {
        closeButton.addEventListener('click', closeSidebar);
    }
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    var dropdownTriggers = document.querySelectorAll('.sidebar-menu-dropdown > .sidebar-menu-item');
    for (var i = 0; i < dropdownTriggers.length; i++) {
        dropdownTriggers[i].addEventListener('click', function (event) {
            event.preventDefault();
            var parent = this.closest('.sidebar-menu-dropdown');
            if (parent) {
                parent.classList.toggle('open');
            }
        });
    }

    var arrowLeft = document.querySelector('.arrow-left');
    var arrowRight = document.querySelector('.arrow-right');
    var movieList = document.querySelector('.movie-list-wrapper');

    if (arrowLeft && arrowRight && movieList) {
        var scrollAmount = 300;

        arrowLeft.addEventListener('click', function () {
            movieList.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        arrowRight.addEventListener('click', function () {
            movieList.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    var movieListContainer = document.querySelector('.movie-list');
    if (movieListContainer) {
        movieListContainer.addEventListener('click', function (event) {
            var clickedItem = event.target.closest('.movie-list-item');
            if (clickedItem && clickedItem.dataset.href) {
                window.location.href = clickedItem.dataset.href;
            }
        });
    }

    var profileBox = document.querySelector('.profile-container');
    var profileButton = document.querySelector('.profile-trigger');
    var profileMenu = document.querySelector('.profile-dropdown');

    if (profileBox && profileButton && profileMenu) {
        profileButton.addEventListener('click', function (event) {
            event.stopPropagation();
            profileBox.classList.toggle('active');
        });

        document.addEventListener('click', function (event) {
            if (!profileBox.contains(event.target)) {
                profileBox.classList.remove('active');
            }
        });

        profileMenu.addEventListener('click', function (event) {
            event.stopPropagation();
        });
    }

    var popup = document.getElementById('contact-popup');
    var openPopupButtons = document.querySelectorAll('.open-popup');
    var closePopupButton = document.querySelector('.close-popup');
    var contactForm = document.querySelector('.contact-form');

    function openPopup() {
        if (popup) {
            popup.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        closeSidebar();
    }

    function closePopup() {
        if (popup) {
            popup.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    for (var j = 0; j < openPopupButtons.length; j++) {
        openPopupButtons[j].addEventListener('click', function (event) {
            event.preventDefault();
            openPopup();
        });
    }

    if (closePopupButton) {
        closePopupButton.addEventListener('click', function (event) {
            event.preventDefault();
            closePopup();
        });
    }

    if (popup) {
        popup.addEventListener('click', function (event) {
            if (event.target === popup) {
                closePopup();
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            alert('Thank you for your message!');
            contactForm.reset();
            closePopup();
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && popup && popup.classList.contains('active')) {
            closePopup();
        }
    });

    var themeButton = document.querySelector('.profile-theme-toggle');
    if (themeButton) {
        var themeIcon = themeButton.querySelector('.theme-icon');
        var themeLabel = themeButton.querySelector('span');
        var savedTheme = localStorage.getItem('theme');
        if (!savedTheme) {
            savedTheme = 'dark';
        }

        function updateThemeDisplay(isLightMode) {
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun', 'fa-moon');
                if (isLightMode) {
                    themeIcon.classList.add('fa-moon');
                } else {
                    themeIcon.classList.add('fa-sun');
                }
            }
            if (themeLabel) {
                themeLabel.textContent = isLightMode ? 'Dark Mode' : 'Light Mode';
            }
        }

        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            document.documentElement.setAttribute('data-theme', 'light');
            updateThemeDisplay(true);
        } else {
            updateThemeDisplay(false);
        }

        themeButton.addEventListener('click', function () {
            document.body.classList.toggle('light-mode');
            var isLightMode = document.body.classList.contains('light-mode');
            document.documentElement.setAttribute('data-theme', isLightMode ? 'light' : 'dark');
            localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
            updateThemeDisplay(isLightMode);
        });
    }

});
