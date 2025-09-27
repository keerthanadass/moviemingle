// Import data from our dedicated data file
import { movies, music } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();
    
    const allContent = [...movies, ...music];

    // --- DOM ELEMENTS ---
    const welcomeScreen = document.getElementById('welcome-screen');
    const loader = document.getElementById('loader');
    const heroSection = document.getElementById('hero-section');
    const moviesGrid = document.getElementById('movies-grid');
    const musicGrid = document.getElementById('music-grid');
    const movieCategoriesContainer = document.getElementById('movie-categories');
    const musicCategoriesContainer = document.getElementById('music-categories');
    const searchBar = document.getElementById('search-bar');
    const searchSuggestions = document.getElementById('search-suggestions');
    
    // Hero navigation elements
    const heroPrevBtn = document.getElementById('hero-prev');
    const heroNextBtn = document.getElementById('hero-next');
    const heroDotsContainer = document.getElementById('hero-dots');

    let activeMovieCategory = 'All';
    let activeMusicCategory = 'All';
    
    // Smart rotation variables
    let heroRotationTimer = null;
    let isUserInteracting = false;
    let idleTimer = null;
    let currentHeroIndex = 0;
    
    // Hero sliding variables
    let isSliding = false;
    let touchStartX = 0;
    let touchEndX = 0;

    // --- SMART ROTATION FUNCTIONS ---
    
    const startHeroRotation = () => {
        if (heroRotationTimer) clearInterval(heroRotationTimer);
        
        heroRotationTimer = setInterval(() => {
            if (!isUserInteracting) {
                nextHeroMovie();
            }
        }, 20000); // Rotate every 20 seconds
    };
    
    const stopHeroRotation = () => {
        if (heroRotationTimer) {
            clearInterval(heroRotationTimer);
            heroRotationTimer = null;
        }
    };
    
    const nextHeroMovie = () => {
        currentHeroIndex = (currentHeroIndex + 1) % movies.length;
        renderHero(currentHeroIndex);
    };
    
    const handleUserInteraction = () => {
        isUserInteracting = true;
        stopHeroRotation();
        
        // Clear existing idle timer
        if (idleTimer) clearTimeout(idleTimer);
        
        // Set new idle timer - resume rotation after 10 seconds of inactivity
        idleTimer = setTimeout(() => {
            isUserInteracting = false;
            startHeroRotation();
        }, 10000);
    };
    
    const setupInteractionListeners = () => {
        // Listen for various user interactions
        const interactionEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
        
        interactionEvents.forEach(event => {
            document.addEventListener(event, handleUserInteraction, true);
        });
        
        // Also listen for interactions on specific elements
        if (searchBar) {
            searchBar.addEventListener('input', handleUserInteraction);
            searchBar.addEventListener('focus', handleUserInteraction);
        }
        
        if (movieCategoriesContainer) {
            movieCategoriesContainer.addEventListener('click', handleUserInteraction);
        }
        
        if (musicCategoriesContainer) {
            musicCategoriesContainer.addEventListener('click', handleUserInteraction);
        }
    };

    // --- RENDER FUNCTIONS ---
    
    const renderHero = (movieIndex = null) => {
        if (!heroSection) return;
        
        // Use provided index or random selection
        const featuredMovie = movieIndex !== null ? movies[movieIndex] : movies[Math.floor(Math.random() * movies.length)];
        currentHeroIndex = movieIndex !== null ? movieIndex : movies.indexOf(featuredMovie);
        
        // Create holographic slides
        const slidesHTML = movies.map((movie, index) => `
            <div class="holographic-slide ${index === currentHeroIndex ? 'active' : ''}" style="background-image: url('${movie.imageUrl}')">
                <div class="holographic-content">
                    <div class="fade-in">
                        <h2 class="holographic-title" data-text="${movie.title}">${movie.title}</h2>
                        <p class="holographic-description">${movie.description}</p>
                        <a href="detail.html?type=movie&id=${movie.id}" class="quantum-button">
                            <span class="button-text">Watch Trailer</span>
                            <div class="button-glow"></div>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
        
        heroSection.innerHTML = `
            <div class="holographic-slides-container">
                <div class="holographic-slides-wrapper" style="transform: translateX(-${currentHeroIndex * 100}%)">
                    ${slidesHTML}
                </div>
            </div>
        `;
        
        // Render dots
        renderHeroDots();
        
        // Add touch/swipe support
        addTouchSupport();
        
        lucide.createIcons();
    };
    
    const renderHeroDots = () => {
        if (!heroDotsContainer) return;
        
        heroDotsContainer.innerHTML = movies.map((_, index) => `
            <button class="holographic-dot ${index === currentHeroIndex ? 'active' : ''}" data-index="${index}"></button>
        `).join('');
    };
    
    const slideToHero = (index) => {
        if (isSliding) {
            console.log('Already sliding, ignoring slide request');
            return;
        }
        
        console.log('Sliding to hero index:', index);
        isSliding = true;
        currentHeroIndex = index;
        
        const slidesWrapper = document.querySelector('.holographic-slides-wrapper');
        if (slidesWrapper) {
            slidesWrapper.style.transform = `translateX(-${currentHeroIndex * 100}%)`;
            console.log('Applied transform to slides wrapper');
        } else {
            console.log('Holographic slides wrapper not found');
        }
        
        // Update dots
        document.querySelectorAll('.holographic-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentHeroIndex);
        });
        
        // Reset sliding state after animation
        setTimeout(() => {
            isSliding = false;
        }, 800);
    };
    
    const nextHeroSlide = () => {
        const nextIndex = (currentHeroIndex + 1) % movies.length;
        slideToHero(nextIndex);
    };
    
    const prevHeroSlide = () => {
        const prevIndex = (currentHeroIndex - 1 + movies.length) % movies.length;
        slideToHero(prevIndex);
    };
    
    const addTouchSupport = () => {
        const slideContainer = document.querySelector('.holographic-slides-container');
        if (!slideContainer) {
            console.log('Holographic slides container not found for touch support');
            return;
        }
        console.log('Adding touch support to holographic slides container');
        
        slideContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            slideContainer.classList.add('touch-panning');
        });
        
        slideContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].clientX;
            slideContainer.classList.remove('touch-panning');
            handleSwipe();
        });
        
        slideContainer.addEventListener('mousedown', (e) => {
            touchStartX = e.clientX;
            slideContainer.classList.add('touch-panning');
        });
        
        slideContainer.addEventListener('mouseup', (e) => {
            touchEndX = e.clientX;
            slideContainer.classList.remove('touch-panning');
            handleSwipe();
        });
    };
    
    const handleSwipe = () => {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextHeroSlide(); // Swipe left - next slide
            } else {
                prevHeroSlide(); // Swipe right - previous slide
            }
        }
    };

    const renderCards = (container, items) => {
        if (!container) return;
        container.innerHTML = '';
        if (items.length === 0) {
            container.innerHTML = `<p class="col-span-full text-center text-red-400">No results found.</p>`;
            return;
        }
        items.forEach((item, index) => {
            const isMusic = item.type === 'music';
            const cardLink = document.createElement('a');
            cardLink.href = `detail.html?type=${item.type}&id=${item.id}`;
            cardLink.className = 'quantum-card fade-in';
            cardLink.style.animationDelay = `${index * 100}ms`;
            
            cardLink.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.title}" class="w-full ${isMusic ? 'aspect-square' : 'aspect-[2/3]'} object-cover">
                <div class="quantum-card-content">
                    <h3 class="quantum-card-title">${item.title}</h3>
                    ${isMusic ? `<p class="quantum-card-subtitle">${item.artist}</p>` : ''}
                </div>
            `;
            container.appendChild(cardLink);
        });
        lucide.createIcons();
    };

    const renderCategories = (container, items, activeCategory, type) => {
        if (!container) return;
        const categories = ['All', ...new Set(items.map(item => item.category))];
        container.innerHTML = categories.map(category => `
            <button data-category="${category}" data-type="${type}" class="holographic-category ${activeCategory === category ? 'active' : ''}">
                ${category}
            </button>
        `).join('');
    };
    
    // --- SEARCH SUGGESTIONS FUNCTIONS ---
    
    const showSuggestions = (suggestions) => {
        if (!searchSuggestions) return;
        
        if (suggestions.length === 0) {
            searchSuggestions.classList.add('hidden');
            return;
        }
        
        searchSuggestions.innerHTML = suggestions.map(item => `
            <div class="suggestion-item px-4 py-3 hover:bg-red-500/20 cursor-pointer transition-colors border-b border-red-500/10 last:border-b-0" data-title="${item.title}" data-type="${item.type}" data-id="${item.id}">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-lg overflow-hidden bg-red-500/20 flex-shrink-0">
                        <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="text-white font-medium truncate">${item.title}</div>
                        <div class="text-red-300 text-sm">${item.type === 'movie' ? 'Movie' : 'Music'} • ${item.category}</div>
                        ${item.artist ? `<div class="text-red-400 text-xs truncate">${item.artist}</div>` : ''}
                    </div>
                    <div class="w-6 h-6 rounded bg-red-500/20 flex items-center justify-center flex-shrink-0">
                        <i data-lucide="${item.type === 'movie' ? 'film' : 'music'}" class="w-3 h-3 text-red-400"></i>
                    </div>
                </div>
            </div>
        `).join('');
        
        searchSuggestions.classList.remove('hidden');
        lucide.createIcons();
    };
    
    const hideSuggestions = () => {
        if (searchSuggestions) {
            searchSuggestions.classList.add('hidden');
        }
    };
    
    const getSearchSuggestions = (query) => {
        if (query.length < 2) return [];
        
        const searchTerm = query.toLowerCase();
        return allContent
            .filter(item => 
                item.title.toLowerCase().includes(searchTerm) ||
                (item.artist && item.artist.toLowerCase().includes(searchTerm)) ||
                item.category.toLowerCase().includes(searchTerm)
            )
            .slice(0, 5); // Limit to 5 suggestions
    };

    // --- EVENT LISTENERS & LOGIC ---

    const handleCategoryClick = (e) => {
        const button = e.target.closest('.holographic-category');
        if (!button) return;

        const category = button.dataset.category;
        const type = button.dataset.type;

        if (type === 'movie') {
            activeMovieCategory = category;
            const filteredMovies = category === 'All' ? movies : movies.filter(m => m.category === category);
            renderCards(moviesGrid, filteredMovies);
            renderCategories(movieCategoriesContainer, movies, activeMovieCategory, 'movie');
        } else if (type === 'music') {
            activeMusicCategory = category;
            const filteredMusic = category === 'All' ? music : music.filter(m => m.category === category);
            renderCards(musicGrid, filteredMusic);
            renderCategories(musicCategoriesContainer, music, activeMusicCategory, 'music');
        }
    };
    
    if (searchBar) {
        searchBar.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            // Show suggestions
            if (searchTerm.length >= 2) {
                const suggestions = getSearchSuggestions(searchTerm);
                showSuggestions(suggestions);
            } else {
                hideSuggestions();
            }
            
            if (searchTerm.length > 0) {
                const filteredContent = allContent.filter(item => item.title.toLowerCase().includes(searchTerm));
                const filteredMovies = filteredContent.filter(item => item.type === 'movie');
                const filteredMusic = filteredContent.filter(item => item.type === 'music');
                renderCards(moviesGrid, filteredMovies);
                renderCards(musicGrid, filteredMusic);
            } else {
                // Reset to active categories
                const filteredMovies = activeMovieCategory === 'All' ? movies : movies.filter(m => m.category === activeMovieCategory);
                const filteredMusic = activeMusicCategory === 'All' ? music : music.filter(m => m.category === activeMusicCategory);
                renderCards(moviesGrid, filteredMovies);
                renderCards(musicGrid, filteredMusic);
            }
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchBar.contains(e.target) && !searchSuggestions.contains(e.target)) {
                hideSuggestions();
            }
        });
        
        // Handle suggestion clicks
        if (searchSuggestions) {
            searchSuggestions.addEventListener('click', (e) => {
                const suggestionItem = e.target.closest('.suggestion-item');
                if (suggestionItem) {
                    const title = suggestionItem.dataset.title;
                    const type = suggestionItem.dataset.type;
                    const id = suggestionItem.dataset.id;
                    
                    // Navigate to detail page
                    window.location.href = `detail.html?type=${type}&id=${id}`;
                }
            });
        }
    }
    
    // --- MAGICAL INTERACTIONS ---
    
    const createMagicalClick = (e) => {
        const sparkle = document.createElement('div');
        sparkle.className = 'click-sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    };
    
    const addMagicalInteractions = () => {
        // Add click sparkles to all interactive elements
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quantum-card, .quantum-button, .holographic-category')) {
                createMagicalClick(e);
            }
        });
        
        // Add magical hover effects to cards
        document.querySelectorAll('.quantum-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.animation = 'magicalGlow 2s ease-in-out infinite';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.animation = '';
            });
        });
    };
    
    // --- WELCOME SCREEN FUNCTIONS ---
    
    const catchphrases = [
        "Where Cinema Meets Passion",
        "Your Gateway to Infinite Stories",
        "Experience Movies Like Never Before",
        "Dive Deep Into Entertainment",
        "Where Every Frame Tells a Story",
        "Unleash Your Inner Cinephile",
        "The Ultimate Movie Experience Awaits",
        "Where Dreams Meet Reality",
        "Your Personal Cinema Paradise",
        "Step Into a World of Wonder"
    ];
    
    const createFloatingParticles = () => {
        if (!welcomeScreen) return;
        
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'welcome-particles';
        welcomeScreen.appendChild(particlesContainer);
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'welcome-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
            particlesContainer.appendChild(particle);
        }
    };
    
    const setRandomCatchphrase = () => {
        const catchphraseElement = document.getElementById('catchphrase');
        if (catchphraseElement) {
            const randomCatchphrase = catchphrases[Math.floor(Math.random() * catchphrases.length)];
            catchphraseElement.textContent = randomCatchphrase;
        }
    };
    
    const showWelcomeScreen = () => {
        if (!welcomeScreen) {
            // If no welcome screen, go directly to loader
            showLoader();
            return;
        }
        
        // Set random catchphrase
        setRandomCatchphrase();
        
        // Create floating particles
        createFloatingParticles();
        
        // Add click handler to skip welcome screen
        welcomeScreen.addEventListener('click', () => {
            if (welcomeScreen) {
                welcomeScreen.classList.add('welcome-exit');
                setTimeout(() => {
                    welcomeScreen.style.display = 'none';
                    welcomeScreen.remove();
                    showLoader();
                }, 100);
            }
        });
        
        // Show welcome screen for 3 seconds (reduced time)
        setTimeout(() => {
            if (welcomeScreen) {
                welcomeScreen.classList.add('welcome-exit');
                setTimeout(() => {
                    welcomeScreen.style.display = 'none';
                    welcomeScreen.remove(); // Completely remove from DOM
                    showLoader();
                }, 1000);
            }
        }, 3000);
    };
    
    const showLoader = () => {
        if (loader) {
            loader.style.display = 'flex';
            loader.style.opacity = '1';
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    loader.classList.add('hidden');
                    initApp();
                }, 500);
            }, 1000); // Show loader for 1 second
        } else {
            initApp();
        }
    };
    
    const initApp = () => {
        console.log('Initializing app...');
        
        renderHero();
        renderCards(moviesGrid, movies);
        renderCards(musicGrid, music);
        renderCategories(movieCategoriesContainer, movies, activeMovieCategory, 'movie');
        renderCategories(musicCategoriesContainer, music, activeMusicCategory, 'music');
        
        // Add magical interactions
        addMagicalInteractions();
        
        if (movieCategoriesContainer) {
            movieCategoriesContainer.addEventListener('click', handleCategoryClick);
            console.log('Movie categories event listener added');
        }
        if (musicCategoriesContainer) {
            musicCategoriesContainer.addEventListener('click', handleCategoryClick);
            console.log('Music categories event listener added');
        }
        
        // Ensure search functionality works
        if (searchBar) {
            console.log('Search bar found and ready');
        }
        
        // Setup hero navigation
        setupHeroNavigation();
        
        // Setup smart rotation
        setupInteractionListeners();
        startHeroRotation();
        
        console.log('App initialization complete - Smart rotation started');
    };
    
    const setupHeroNavigation = () => {
        console.log('Setting up hero navigation...');
        console.log('Hero prev button:', heroPrevBtn);
        console.log('Hero next button:', heroNextBtn);
        console.log('Hero dots container:', heroDotsContainer);
        
        // Navigation buttons
        if (heroPrevBtn) {
            heroPrevBtn.addEventListener('click', () => {
                console.log('Previous button clicked');
                prevHeroSlide();
                handleUserInteraction(); // Pause auto-rotation
            });
            console.log('Previous button event listener added');
        } else {
            console.log('Hero prev button not found');
        }
        
        if (heroNextBtn) {
            heroNextBtn.addEventListener('click', () => {
                console.log('Next button clicked');
                nextHeroSlide();
                handleUserInteraction(); // Pause auto-rotation
            });
            console.log('Next button event listener added');
        } else {
            console.log('Hero next button not found');
        }
        
        // Dots navigation
        if (heroDotsContainer) {
            heroDotsContainer.addEventListener('click', (e) => {
                console.log('Dots container clicked');
                const dot = e.target.closest('.holographic-dot');
                if (dot) {
                    const index = parseInt(dot.dataset.index);
                    console.log('Dot clicked, index:', index);
                    slideToHero(index);
                    handleUserInteraction(); // Pause auto-rotation
                } else {
                    console.log('No dot found in click target');
                }
            });
            console.log('Dots navigation event listener added');
        } else {
            console.log('Hero dots container not found');
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevHeroSlide();
                handleUserInteraction();
            } else if (e.key === 'ArrowRight') {
                nextHeroSlide();
                handleUserInteraction();
            }
        });
    };

    // --- INITIALIZATION ---
    function init() {
        // Start with welcome screen
        showWelcomeScreen();
    }

    init();
});
