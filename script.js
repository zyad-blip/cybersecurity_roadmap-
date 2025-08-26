// Cybersecurity Roadmap - Enhanced JavaScript
// Professional, interactive website with enhanced search, filtering, and progress tracking

class CybersecurityRoadmap {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.searchData = [];
        this.userProgress = JSON.parse(localStorage.getItem('userProgress')) || {};
        this.searchFilters = {
            type: 'all',
            category: 'all',
            difficulty: 'all'
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.loadSearchData();
        this.initializeProgress();
        this.setupIntersectionObserver();
        this.initializeSearchFilters();
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Enhanced search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchModal = document.getElementById('searchModal');
        const closeSearch = document.getElementById('closeSearch');
        const searchInput = document.getElementById('searchInput');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.openSearchModal());
        }
        if (closeSearch) {
            closeSearch.addEventListener('click', () => this.closeSearchModal());
        }
        if (searchModal) {
            searchModal.addEventListener('click', (e) => {
                if (e.target === searchModal) this.closeSearchModal();
            });
        }
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') this.closeSearchModal();
            });
            searchInput.addEventListener('focus', () => this.showSearchSuggestions());
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
            });
        });

        // Enhanced topic card interactions
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', () => this.handleTopicClick(card));
            card.addEventListener('mouseenter', () => this.handleTopicHover(card, true));
            card.addEventListener('mouseleave', () => this.handleTopicHover(card, false));
        });

        // Progress tracking
        document.addEventListener('click', (e) => {
            if (e.target.matches('.progress-checkbox')) {
                this.updateProgress(e.target);
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                this.openSearchModal();
            }
        });
    }

    // Enhanced Search & Filtering
    initializeSearchFilters() {
        const searchModal = document.getElementById('searchModal');
        if (!searchModal) return;

        // Add filter controls to search modal
        const searchContent = searchModal.querySelector('.p-6');
        if (searchContent) {
            const filterControls = document.createElement('div');
            filterControls.className = 'mb-4 space-y-3';
            filterControls.innerHTML = `
                <div class="flex flex-wrap gap-3">
                    <select id="typeFilter" class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:bg-gray-700 dark:text-white">
                        <option value="all">All Types</option>
                        <option value="topic">Topics</option>
                        <option value="resource">Resources</option>
                        <option value="tool">Tools</option>
                        <option value="certification">Certifications</option>
                    </select>
                    <select id="categoryFilter" class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:bg-gray-700 dark:text-white">
                        <option value="all">All Categories</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="free">Free</option>
                        <option value="premium">Premium</option>
                    </select>
                    <button id="clearFilters" class="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                        Clear Filters
                    </button>
                </div>
            `;

            // Insert filters after the search input
            const searchInput = searchContent.querySelector('#searchInput');
            if (searchInput) {
                searchInput.parentNode.insertBefore(filterControls, searchInput.nextSibling);
            }

            // Add event listeners for filters
            this.setupFilterEventListeners();
        }
    }

    setupFilterEventListeners() {
        const typeFilter = document.getElementById('typeFilter');
        const categoryFilter = document.getElementById('categoryFilter');
        const clearFilters = document.getElementById('clearFilters');

        if (typeFilter) {
            typeFilter.addEventListener('change', () => {
                this.searchFilters.type = typeFilter.value;
                this.applySearchFilters();
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                this.searchFilters.category = categoryFilter.value;
                this.applySearchFilters();
            });
        }

        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearSearchFilters());
        }
    }

    clearSearchFilters() {
        this.searchFilters = { type: 'all', category: 'all', difficulty: 'all' };
        
        const typeFilter = document.getElementById('typeFilter');
        const categoryFilter = document.getElementById('categoryFilter');
        
        if (typeFilter) typeFilter.value = 'all';
        if (categoryFilter) categoryFilter.value = 'all';
        
        this.applySearchFilters();
    }

    applySearchFilters() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            this.handleSearch(searchInput.value);
        }
    }

    showSearchSuggestions() {
        const searchResults = document.getElementById('searchResults');
        if (!searchResults) return;

        // Show popular searches
        const suggestions = [
            'Networking Fundamentals',
            'Penetration Testing',
            'OSCP Certification',
            'Wireshark',
            'Metasploit',
            'Incident Response'
        ];

        const suggestionsHTML = `
            <div class="mb-4">
                <h4 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Popular Searches:</h4>
                <div class="flex flex-wrap gap-2">
                    ${suggestions.map(suggestion => `
                        <button class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                onclick="window.roadmapApp.handleSuggestionClick('${suggestion}')">
                            ${suggestion}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        searchResults.innerHTML = suggestionsHTML;
    }

    handleSuggestionClick(suggestion) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = suggestion;
            this.handleSearch(suggestion);
        }
    }

    // Enhanced search with filters
    handleSearch(query) {
        if (!query.trim()) {
            this.showSearchSuggestions();
            return;
        }

        let results = this.searchData.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        );

        // Apply filters
        results = this.filterSearchResults(results);

        this.displaySearchResults(results);
    }

    filterSearchResults(results) {
        return results.filter(item => {
            if (this.searchFilters.type !== 'all' && item.type !== this.searchFilters.type) {
                return false;
            }
            if (this.searchFilters.category !== 'all' && item.category !== this.searchFilters.category) {
                return false;
            }
            return true;
        });
    }

    // Enhanced display with better formatting
    displaySearchResults(results) {
        const searchResults = document.getElementById('searchResults');
        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-search text-4xl text-gray-400 mb-4"></i>
                    <p class="text-gray-500 dark:text-gray-400">No results found</p>
                    <p class="text-sm text-gray-400 dark:text-gray-500 mt-2">Try adjusting your search terms or filters</p>
                </div>
            `;
            return;
        }

        const resultsHTML = results.map(item => `
            <div class="search-result-item p-4 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-all duration-200 border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                 onclick="window.roadmapApp.handleSearchResultClick('${item.url}')">
                <div class="flex items-start space-x-4">
                    <div class="search-result-icon ${this.getSearchResultIconClass(item.type)} flex-shrink-0">
                        <i class="${this.getSearchResultIcon(item.type)}"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="font-semibold text-gray-900 dark:text-white truncate">${item.title}</h4>
                        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">${item.description}</p>
                        <div class="flex items-center space-x-2 mt-2">
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${this.getCategoryBadgeClass(item.category)}">
                                ${item.category}
                            </span>
                            <span class="text-xs text-gray-500 dark:text-gray-400">${item.type}</span>
                        </div>
                    </div>
                    <div class="flex-shrink-0">
                        <i class="fas fa-chevron-right text-gray-400"></i>
                    </div>
                </div>
            </div>
        `).join('');

        searchResults.innerHTML = resultsHTML;
    }

    getCategoryBadgeClass(category) {
        const classes = {
            'beginner': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            'intermediate': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
            'advanced': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
            'free': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            'premium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
        };
        return classes[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }

    // Enhanced topic interactions
    handleTopicHover(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-4px) scale(1.02)';
            card.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
        } else {
            card.style.transform = '';
            card.style.boxShadow = '';
        }
    }

    // Theme Management
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.currentTheme);
        
        // Show theme change notification
        this.showNotification(`Switched to ${this.currentTheme} mode`, 'info');
    }

    applyTheme() {
        const icon = document.querySelector('#themeToggle i');
        if (this.currentTheme === 'dark') {
            document.documentElement.classList.add('dark');
            if (icon) icon.className = 'fas fa-sun';
        } else {
            document.documentElement.classList.remove('dark');
            if (icon) icon.className = 'fas fa-moon';
        }
    }

    // Mobile Menu
    toggleMobileMenu() {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu) {
            mobileMenu.classList.toggle('hidden');
            // Add smooth animation
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.style.animation = 'slideDown 0.3s ease-out';
            }
        }
    }

    // Search Functionality
    openSearchModal() {
        const searchModal = document.getElementById('searchModal');
        const searchInput = document.getElementById('searchInput');
        if (searchModal && searchInput) {
            searchModal.classList.remove('hidden');
            searchInput.focus();
            this.showSearchSuggestions();
        }
    }

    closeSearchModal() {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.add('hidden');
        }
    }

    loadSearchData() {
        // Enhanced search data with more metadata
        this.searchData = [
            // Topics
            { type: 'topic', title: 'Networking Fundamentals', description: 'TCP/IP, OSI Model, Network Protocols', category: 'beginner', url: '#roadmap' },
            { type: 'topic', title: 'Linux Essentials', description: 'Command Line, File System, Permissions', category: 'beginner', url: '#roadmap' },
            { type: 'topic', title: 'Programming Basics', description: 'Python, Bash Scripting, Web Technologies', category: 'beginner', url: '#roadmap' },
            { type: 'topic', title: 'Security Concepts', description: 'CIA Triad, Threat Models, Basic Cryptography', category: 'beginner', url: '#roadmap' },
            { type: 'topic', title: 'Penetration Testing', description: 'Vulnerability Assessment, Exploitation, Reporting', category: 'intermediate', url: '#roadmap' },
            { type: 'topic', title: 'Incident Response', description: 'Detection, Analysis, Containment, Recovery', category: 'intermediate', url: '#roadmap' },
            { type: 'topic', title: 'Digital Forensics', description: 'Evidence Collection, Analysis, Chain of Custody', category: 'intermediate', url: '#roadmap' },
            { type: 'topic', title: 'Malware Analysis', description: 'Static Analysis, Dynamic Analysis, Reverse Engineering', category: 'intermediate', url: '#roadmap' },
            { type: 'topic', title: 'Red Teaming', description: 'Advanced Adversary Simulation, Social Engineering', category: 'advanced', url: '#roadmap' },
            { type: 'topic', title: 'Threat Hunting', description: 'Proactive Threat Detection, Intelligence Analysis', category: 'advanced', url: '#roadmap' },
            { type: 'topic', title: 'Security Architecture', description: 'Zero Trust, Defense in Depth, Risk Management', category: 'advanced', url: '#roadmap' },
            { type: 'topic', title: 'Security Research', description: 'Vulnerability Research, Exploit Development', category: 'advanced', url: '#roadmap' },

            // Resources
            { type: 'resource', title: 'Cybrary', description: 'Free cybersecurity learning platform', category: 'free', url: 'https://www.cybrary.it' },
            { type: 'resource', title: 'SANS Cyber Aces', description: 'Free cybersecurity courses', category: 'free', url: 'https://www.sans.org' },
            { type: 'resource', title: 'Coursera', description: 'Free cybersecurity tracks', category: 'free', url: 'https://www.coursera.org' },
            { type: 'resource', title: 'Offensive Security', description: 'OSCP, OSCE certifications', category: 'premium', url: 'https://www.offensive-security.com' },
            { type: 'resource', title: 'SANS Institute', description: 'Professional security training', category: 'premium', url: 'https://www.sans.org' },
            { type: 'resource', title: 'eLearnSecurity', description: 'Practical security labs', category: 'premium', url: 'https://www.elearnsecurity.com' },
            { type: 'resource', title: 'HackTheBox', description: 'CTF challenges and labs', category: 'free', url: 'https://www.hackthebox.com' },
            { type: 'resource', title: 'VulnHub', description: 'Vulnerable virtual machines', category: 'free', url: 'https://www.vulnhub.com' },
            { type: 'resource', title: 'TryHackMe', description: 'Interactive learning platform', category: 'free', url: 'https://www.tryhackme.com' },

            // Tools
            { type: 'tool', title: 'Wireshark', description: 'Network protocol analyzer', category: 'free', url: 'https://www.wireshark.org' },
            { type: 'tool', title: 'Nmap', description: 'Network discovery and security auditing', category: 'free', url: 'https://www.nmap.org' },
            { type: 'tool', title: 'Metasploit', description: 'Penetration testing framework', category: 'free', url: 'https://www.metasploit.com' },
            { type: 'tool', title: 'Burp Suite', description: 'Web application security testing', category: 'premium', url: 'https://portswigger.net/burp' },
            { type: 'tool', title: 'Nessus', description: 'Vulnerability scanner', category: 'premium', url: 'https://www.tenable.com/products/nessus' },
            { type: 'tool', title: 'Autopsy', description: 'Digital forensics platform', category: 'free', url: 'https://www.autopsy.com' },

            // Certifications
            { type: 'certification', title: 'CompTIA Security+', description: 'Entry-level security certification', category: 'beginner', url: 'https://www.comptia.org/certifications/security' },
            { type: 'certification', title: 'OSCP', description: 'Hands-on penetration testing', category: 'intermediate', url: 'https://www.offensive-security.com/pwk-oscp/' },
            { type: 'certification', title: 'CISSP', description: 'Information security leadership', category: 'advanced', url: 'https://www.isc2.org/certifications/cissp' }
        ];
    }

    // Navigation and Scrolling
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Topic Interactions
    handleTopicClick(card) {
        const topic = card.dataset.topic;
        const stage = card.closest('.roadmap-stage').dataset.stage;
        
        // Add visual feedback
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        // Update progress
        this.updateTopicProgress(topic, stage);
        
        // Show tooltip or additional info
        this.showTopicInfo(topic, stage);
    }

    updateTopicProgress(topic, stage) {
        if (!this.userProgress[stage]) {
            this.userProgress[stage] = {};
        }
        
        if (!this.userProgress[stage][topic]) {
            this.userProgress[stage][topic] = {
                started: new Date().toISOString(),
                completed: false,
                timeSpent: 0
            };
        }
        
        localStorage.setItem('userProgress', JSON.stringify(this.userProgress));
        this.updateProgressDisplay();
    }

    showTopicInfo(topic, stage) {
        // Create and show a tooltip with additional information
        const tooltip = document.createElement('div');
        tooltip.className = 'fixed z-50 bg-gray-900 text-white p-4 rounded-lg shadow-xl max-w-sm';
        tooltip.innerHTML = this.getTopicTooltipContent(topic, stage);
        
        document.body.appendChild(tooltip);
        
        // Position tooltip near the clicked card
        const card = document.querySelector(`[data-topic="${topic}"]`);
        if (card) {
            const rect = card.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2}px`;
            tooltip.style.top = `${rect.bottom + 10}px`;
            tooltip.style.transform = 'translateX(-50%)';
        }
        
        // Remove tooltip after 3 seconds
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
        }, 3000);
    }

    getTopicTooltipContent(topic, stage) {
        const topicInfo = {
            'networking': {
                title: 'Networking Fundamentals',
                description: 'Essential knowledge for all cybersecurity professionals',
                resources: ['CompTIA Network+', 'Wireshark', 'Packet Tracer'],
                estimatedTime: '2-3 months'
            },
            'linux': {
                title: 'Linux Essentials',
                description: 'Master the command line and system administration',
                resources: ['Linux Academy', 'Kali Linux', 'Ubuntu'],
                estimatedTime: '1-2 months'
            },
            'programming': {
                title: 'Programming Basics',
                description: 'Learn to automate tasks and understand code',
                resources: ['Python.org', 'Codecademy', 'GitHub'],
                estimatedTime: '3-4 months'
            }
        };

        const info = topicInfo[topic] || {
            title: topic.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
            description: 'Essential cybersecurity knowledge',
            resources: ['Online courses', 'Practice labs', 'Documentation'],
            estimatedTime: '2-4 months'
        };

        return `
            <h4 class="font-semibold mb-2">${info.title}</h4>
            <p class="text-sm mb-3">${info.description}</p>
            <div class="mb-3">
                <strong class="text-xs uppercase tracking-wide">Resources:</strong>
                <div class="text-xs mt-1">${info.resources.join(', ')}</div>
            </div>
            <div class="text-xs text-gray-300">
                <strong>Estimated Time:</strong> ${info.estimatedTime}
            </div>
        `;
    }

    // Progress Tracking
    initializeProgress() {
        this.updateProgressDisplay();
        this.createProgressTracker();
    }

    updateProgressDisplay() {
        const stages = ['beginner', 'intermediate', 'advanced'];
        let totalTopics = 0;
        let completedTopics = 0;

        stages.forEach(stage => {
            const stageElement = document.querySelector(`[data-stage="${stage}"]`);
            if (stageElement) {
                const topics = stageElement.querySelectorAll('.topic-card');
                topics.forEach(topic => {
                    totalTopics++;
                    const topicName = topic.dataset.topic;
                    if (this.userProgress[stage]?.[topicName]?.completed) {
                        completedTopics++;
                        this.addProgressIndicator(topic, true);
                    } else if (this.userProgress[stage]?.[topicName]?.started) {
                        this.addProgressIndicator(topic, false);
                    }
                });
            }
        });

        this.updateOverallProgress(completedTopics, totalTopics);
    }

    addProgressIndicator(topicCard, completed) {
        // Remove existing indicator
        const existingIndicator = topicCard.querySelector('.progress-indicator');
        if (existingIndicator) {
            existingIndicator.remove();
        }

        // Add new indicator
        const indicator = document.createElement('div');
        indicator.className = `progress-indicator absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
            completed 
                ? 'bg-green-500 text-white' 
                : 'bg-blue-500 text-white'
        }`;
        indicator.innerHTML = completed ? '✓' : '▶';
        
        topicCard.style.position = 'relative';
        topicCard.appendChild(indicator);
    }

    updateOverallProgress(completed, total) {
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        // Update progress tracker if it exists
        const progressTracker = document.querySelector('.progress-tracker');
        if (progressTracker) {
            const progressText = progressTracker.querySelector('.progress-text');
            if (progressText) {
                progressText.textContent = `${percentage}%`;
            }
        }

        // Store overall progress
        localStorage.setItem('overallProgress', JSON.stringify({ completed, total, percentage }));
    }

    createProgressTracker() {
        const existingTracker = document.querySelector('.progress-tracker');
        if (existingTracker) return;

        const tracker = document.createElement('div');
        tracker.className = 'progress-tracker';
        tracker.innerHTML = `
            <div class="progress-circle">
                <div class="progress-fill" style="transform: rotate(-90deg);"></div>
                <div class="progress-text">0%</div>
            </div>
        `;

        document.body.appendChild(tracker);
    }

    // Intersection Observer for animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all roadmap stages and topic cards
        document.querySelectorAll('.roadmap-stage, .topic-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${this.getToastTypeClass(type)}`;
        toast.innerHTML = `
            <div class="flex items-center space-x-3">
                <i class="${this.getToastIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(toast);

        // Remove toast after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 3000);
    }

    getToastTypeClass(type) {
        const classes = {
            success: 'border-green-500 bg-green-50 dark:bg-green-900/20',
            error: 'border-red-500 bg-red-50 dark:bg-red-900/20',
            warning: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-500/20',
            info: 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
        };
        return classes[type] || classes.info;
    }

    getToastIcon(type) {
        const icons = {
            success: 'fas fa-check-circle text-green-500',
            error: 'fas fa-exclamation-circle text-red-500',
            warning: 'fas fa-exclamation-triangle text-yellow-500',
            info: 'fas fa-info-circle text-blue-500'
        };
        return icons[type] || icons.info;
    }

    getSearchResultIcon(type) {
        const icons = {
            topic: 'fas fa-graduation-cap',
            resource: 'fas fa-book',
            tool: 'fas fa-tools',
            certification: 'fas fa-certificate'
        };
        return icons[type] || 'fas fa-info-circle';
    }

    getSearchResultIconClass(type) {
        const classes = {
            topic: 'w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center',
            resource: 'w-10 h-10 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center justify-center',
            tool: 'w-10 h-10 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center',
            certification: 'w-10 h-10 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg flex items-center justify-center'
        };
        return classes[type] || 'w-10 h-10 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg flex items-center justify-center';
    }

    handleSearchResultClick(url) {
        if (url.startsWith('#')) {
            this.scrollToSection(url.substring(1));
            this.closeSearchModal();
        } else if (url.startsWith('http')) {
            window.open(url, '_blank');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.roadmapApp = new CybersecurityRoadmap();
    
    // Add global functions for onclick handlers
    window.scrollToSection = (sectionId) => {
        window.roadmapApp.scrollToSection(sectionId);
    };
    
    window.roadmapApp.handleSearchResultClick = (url) => {
        window.roadmapApp.handleSearchResultClick(url);
    };

    window.roadmapApp.handleSuggestionClick = (suggestion) => {
        window.roadmapApp.handleSuggestionClick(suggestion);
    };
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CybersecurityRoadmap;
}

