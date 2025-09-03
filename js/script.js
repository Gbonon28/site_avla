document.addEventListener('DOMContentLoaded', function() {
    // Gestion du menu mobile
    const menuToggle = {
        navLinks: document.getElementById("navLinks"),
        menuBtn: document.querySelector(".fa-bars"),
        closeBtn: document.querySelector(".fa-times"),
        
        init: function() {
            if (this.menuBtn) this.menuBtn.addEventListener('click', this.show.bind(this));
            if (this.closeBtn) this.closeBtn.addEventListener('click', this.hide.bind(this));
        },
        
        show: function() {
            this.navLinks.classList.add("active");
            document.body.style.overflow = 'hidden';
        },
        
        hide: function() {
            this.navLinks.classList.remove("active");
            document.body.style.overflow = '';
        }
    };
    menuToggle.init();

    // Fonctions pour le menu mobile
function showMenu() {
    document.getElementById("navLinks").style.right = "0";
    document.body.style.overflow = "hidden"; // Bloque le scroll
}

function hideMenu() {
    document.getElementById("navLinks").style.right = "-200px";
    document.body.style.overflow = ""; // Rétablit le scroll
}

// Écouteurs d'événements pour le chargement du DOM
document.addEventListener('DOMContentLoaded', function() {
    // Version plus robuste avec vérification des éléments
    const menuBtn = document.querySelector('.fa-bars');
    const closeBtn = document.querySelector('.fa-times');
    
    if (menuBtn) menuBtn.addEventListener('click', showMenu);
    if (closeBtn) closeBtn.addEventListener('click', hideMenu);
});


    // Effet de scroll sur la navigation
    const navScrollEffect = {
        nav: document.querySelector('nav'),
        
        init: function() {
            if (this.nav) {
                window.addEventListener('scroll', this.toggleShadow.bind(this));
            }
        },
        
        toggleShadow: function() {
            this.nav.style.boxShadow = window.scrollY > 50 
                ? '0 2px 10px rgba(0, 0, 0, 0.1)' 
                : 'none';
        }
    };
    navScrollEffect.init();

    // Système de filtrage des véhicules
    const vehicleFilter = {
        filterBtns: document.querySelectorAll('.filter-btn'),
        vehicleItems: document.querySelectorAll('.vehicle-item'),
        
        init: function() {
            if (this.filterBtns.length > 0) {
                this.filterBtns.forEach(btn => {
                    btn.addEventListener('click', this.filter.bind(this));
                });
            }
        },
        
        filter: function(e) {
            const btn = e.currentTarget;
            const filterValue = btn.getAttribute('data-filter');
            
            // Mettre à jour les boutons actifs
            this.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filtrer les véhicules
            this.vehicleItems.forEach(item => {
                const shouldShow = filterValue === 'all' || item.classList.contains(filterValue);
                this.toggleVehicle(item, shouldShow);
            });
        },
        
        toggleVehicle: function(item, show) {
            if (show) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        }
    };
    vehicleFilter.init();

    // Gestion des favoris
    const favoritesManager = {
        favoriteBtns: document.querySelectorAll('.favorite-btn'),
        
        init: function() {
            this.favoriteBtns.forEach(btn => {
                const vehicleId = btn.getAttribute('data-vehicle-id');
                
                // État initial
                if (this.isFavorite(vehicleId)) {
                    btn.classList.add('active');
                }
                
                btn.addEventListener('click', () => this.toggleFavorite(btn, vehicleId));
            });
        },
        
        isFavorite: function(vehicleId) {
            return localStorage.getItem(`fav_${vehicleId}`) !== null;
        },
        
        toggleFavorite: function(btn, vehicleId) {
            btn.classList.toggle('active');
            
            if (this.isFavorite(vehicleId)) {
                localStorage.removeItem(`fav_${vehicleId}`);
            } else {
                localStorage.setItem(`fav_${vehicleId}`, 'true');
            }
        }
    };
    favoritesManager.init();

    // Comparateur de véhicules
    const vehicleComparator = {
        compareCheckboxes: document.querySelectorAll('.compare-checkbox'),
        compareBtn: document.getElementById('compare-btn'),
        selectedVehicles: [],
        
        init: function() {
            if (this.compareCheckboxes.length > 0) {
                this.compareCheckboxes.forEach(checkbox => {
                    checkbox.addEventListener('change', this.handleSelection.bind(this));
                });
            }
        },
        
        handleSelection: function(e) {
            const checkbox = e.currentTarget;
            const vehicleId = checkbox.getAttribute('data-vehicle-id');
            
            if (checkbox.checked) {
                if (this.selectedVehicles.length < 3) {
                    this.selectedVehicles.push(vehicleId);
                } else {
                    checkbox.checked = false;
                    this.showAlert('Vous ne pouvez comparer que 3 véhicules maximum');
                    return;
                }
            } else {
                this.selectedVehicles = this.selectedVehicles.filter(id => id !== vehicleId);
            }
            
            this.updateCompareButton();
        },
        
        updateCompareButton: function() {
            if (this.selectedVehicles.length >= 2) {
                this.compareBtn.classList.remove('disabled');
                this.compareBtn.href = `compare.html?ids=${this.selectedVehicles.join(',')}`;
            } else {
                this.compareBtn.classList.add('disabled');
                this.compareBtn.removeAttribute('href');
            }
        },
        
        showAlert: function(message) {
            alert(message);
        }
    };
    vehicleComparator.init();

    // Contact WhatsApp
    const whatsappContact = {
        contactForms: document.querySelectorAll('.quick-contact-form'),
        
        init: function() {
            this.contactForms.forEach(form => {
                form.addEventListener('submit', this.handleSubmit.bind(this));
            });
        },
        
        handleSubmit: function(e) {
            e.preventDefault();
            const form = e.currentTarget;
            const vehicleId = form.getAttribute('data-vehicle-id');
            
            const formData = {
                name: form.querySelector('input[name="name"]').value,
                phone: form.querySelector('input[name="phone"]').value,
                message: form.querySelector('textarea').value
            };
            
            const whatsappUrl = this.buildWhatsAppUrl(vehicleId, formData);
            window.open(whatsappUrl, '_blank');
        },
        
        buildWhatsAppUrl: function(vehicleId, {name, phone, message}) {
            const baseUrl = 'https://wa.me/2250758465940?text=';
            const text = `Je suis intéressé par le véhicule ${vehicleId}%0ANom: ${name}%0ATéléphone: ${phone}%0AMessage: ${message}`;
            return baseUrl + encodeURIComponent(text);
        }
    };
    whatsappContact.init();

    // Animation au scroll
    const scrollAnimator = {
        observer: null,
        
        init: function() {
            this.observer = new IntersectionObserver(this.handleIntersection, { 
                threshold: 0.1 
            });
            
            document.querySelectorAll('.vehicle-item, .service-col').forEach(item => {
                this.observer.observe(item);
            });
        },
        
        handleIntersection: function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }
    };
    scrollAnimator.init();

    // Calculateur d'assurance
    const insuranceCalculator = {
        form: document.getElementById('insurance-calculator'),
        resultSection: document.getElementById('calculation-result'),
        
        init: function() {
            if (this.form) {
                this.form.addEventListener('submit', this.calculate.bind(this));
                
                document.querySelectorAll('.calculate-btn').forEach(btn => {
                    btn.addEventListener('click', this.scrollToCalculator.bind(this));
                });
            }
        },
        
        calculate: function(e) {
            e.preventDefault();
            
            const formData = {
                vehicleType: this.form.querySelector('#vehicle-type').value,
                vehicleValue: parseInt(this.form.querySelector('#vehicle-value').value),
                driverAge: parseInt(this.form.querySelector('#driver-age').value),
                driverExperience: parseInt(this.form.querySelector('#driver-experience').value),
                insuranceType: this.form.querySelector('#insurance-type').value
            };
            
            const premium = this.calculatePremium(formData);
            this.displayResult(premium);
        },
        
        calculatePremium: function({vehicleType, vehicleValue, driverAge, driverExperience, insuranceType}) {
            let basePremium = vehicleValue * 0.03;
            
            // Facteurs de type de véhicule
            const vehicleFactors = {
                'citadine': 0.9,
                'berline': 1,
                'suv': 1.2,
                'utilitaire': 1.15
            };
            basePremium *= vehicleFactors[vehicleType] || 1;
            
            // Facteurs d'âge
            if (driverAge < 25) basePremium *= 1.3;
            else if (driverAge < 40) basePremium *= 0.9;
            
            // Facteurs d'expérience
            if (driverExperience < 2) basePremium *= 1.2;
            else if (driverExperience >= 5) basePremium *= 0.85;
            
            // Facteurs de type d'assurance
            const insuranceFactors = {
                'tous-risques': 1.5,
                'tierce-collision': 1.2,
                'tiers': 0.8
            };
            basePremium *= insuranceFactors[insuranceType] || 1;
            
            return Math.round(basePremium);
        },
        
        displayResult: function(premium) {
            this.resultSection.querySelector('#estimated-premium').textContent = premium.toLocaleString();
            this.resultSection.classList.remove('hidden');
            this.resultSection.scrollIntoView({ behavior: 'smooth' });
        },
        
        scrollToCalculator: function(e) {
            e.preventDefault();
            document.querySelector('.calculator-section').scrollIntoView({ behavior: 'smooth' });
            this.form.querySelector('#insurance-type').value = e.currentTarget.getAttribute('data-type');
        }
    };
    insuranceCalculator.init();

    // FAQ Accordéon
    const faqAccordion = {
        questions: document.querySelectorAll('.faq-question'),
        
        init: function() {
            this.questions.forEach(question => {
                question.addEventListener('click', this.toggleAnswer.bind(this));
            });
        },
        
        toggleAnswer: function(e) {
            const question = e.currentTarget;
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');
            
            // Fermer toutes les autres réponses
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer && item.classList.contains('show')) {
                    this.closeItem(item);
                }
            });
            
            // Basculer l'état actuel
            if (answer.classList.contains('show')) {
                this.closeItem(answer);
            } else {
                this.openItem(answer, icon);
            }
        },
        
        openItem: function(answer, icon) {
            answer.classList.add('show');
            icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
        },
        
        closeItem: function(answer) {
            answer.classList.remove('show');
            const icon = answer.previousElementSibling.querySelector('i');
            icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
        }
    };
    faqAccordion.init();
});

// Animation au défilement
window.addEventListener('scroll', function () {
    document.querySelectorAll('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});
