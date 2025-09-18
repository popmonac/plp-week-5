(function(){
        // PART 1: VARIABLES AND CONDITIONALS
        
        // Variable declarations
        let propertyViewCount = 0;
        let userPreferences = {
            favoriteType: '',
            maxBudget: 500000,
            minBedrooms: 1
        };
        const propertyTypes = ['Apartment', 'House', 'Condo', 'Townhouse'];
        let isSearching = false;
        
        // Conditional example - Welcome message based on time
        function showWelcomeMessage() {
            const currentHour = new Date().getHours();
            let greeting;
            
            if (currentHour < 12) {
                greeting = "Good morning! Ready to find your dream home?";
            } else if (currentHour < 17) {
                greeting = "Good afternoon! Let's explore some properties!";
            } else {
                greeting = "Good evening! Perfect time to browse homes!";
            }
            
            console.log(greeting);
            return greeting;
        }
        
        // PART 2: CUSTOM FUNCTIONS
        
        // Function 1: Format price with commas
        function formatPrice(price) {
            return ' + price.toLocaleString();
        }
        
        // Function 2: Generate search results based on user input
        function generateSearchResults(propertyType, maxPrice, bedrooms, location) {
            const results = [];
            
            // Simple search simulation
            if (propertyType === 'All Types' || propertyType === 'Apartment') {
                results.push('Downtown Luxury Apartment - $420,000');
            }
            if (propertyType === 'All Types' || propertyType === 'House') {
                results.push('Suburban Family Home - $580,000');
            }
            if (propertyType === 'All Types' || propertyType === 'Condo') {
                results.push('Modern City Condo - $350,000');
            }
            
            return results;
        }
        
        // PART 3: LOOPS
        
        // Loop example 1: Display all property types
        function displayPropertyTypes() {
            console.log("Available Property Types:");
            for (let i = 0; i < propertyTypes.length; i++) {
                console.log((i + 1) + ". " + propertyTypes[i]);
            }
        }
        
        // Loop example 2: Count properties in each price range
        function analyzePropertyPrices() {
            const prices = [320000, 450000, 520000, 650000, 420000, 580000, 350000];
            let lowPrice = 0;
            let midPrice = 0;
            let highPrice = 0;
            
            for (let price of prices) {
                if (price < 400000) {
                    lowPrice++;
                } else if (price < 600000) {
                    midPrice++;
                } else {
                    highPrice++;
                }
            }
            
            console.log("Price Analysis:");
            console.log("Low range (under $400k): " + lowPrice + " properties");
            console.log("Mid range ($400k-$600k): " + midPrice + " properties");
            console.log("High range (over $600k): " + highPrice + " properties");
        }
        
        // PART 4: DOM INTERACTIONS
        
        // DOM Interaction 1: Update price display when slider changes
        function updatePriceDisplay() {
            const priceSlider = document.getElementById('price-range');
            const priceDisplay = document.getElementById('price-display');
            
            priceSlider.addEventListener('input', function() {
                const price = parseInt(this.value);
                priceDisplay.textContent = formatPrice(price);
                userPreferences.maxBudget = price;
            });
        }
        
        // DOM Interaction 2: Handle search button click
        function setupSearchButton() {
            const searchBtn = document.getElementById('search-btn');
            const searchResults = document.getElementById('search-results');
            
            searchBtn.addEventListener('click', function() {
                // Get form values
                const propertyType = document.getElementById('property-type').value;
                const maxPrice = document.getElementById('price-range').value;
                const bedrooms = document.getElementById('bedrooms').value;
                const location = document.getElementById('location').value;
                
                // Show loading state
                isSearching = true;
                searchBtn.textContent = 'Searching...';
                searchBtn.classList.add('loading');
                
                // Simulate search delay
                setTimeout(() => {
                    const results = generateSearchResults(propertyType, maxPrice, bedrooms, location);
                    
                    // Display results
                    searchResults.innerHTML = '<h4>Search Results:</h4>';
                    if (results.length > 0) {
                        results.forEach(result => {
                            searchResults.innerHTML += '<p>• ' + result + '</p>';
                        });
                    } else {
                        searchResults.innerHTML += '<p>No properties found matching your criteria.</p>';
                    }
                    
                    searchResults.classList.remove('hidden');
                    searchBtn.textContent = 'Search Properties';
                    searchBtn.classList.remove('loading');
                    isSearching = false;
                }, 1500);
            });
        }
        
        // DOM Interaction 3: Property view counter and contact button
        function setupViewCounter() {
            const viewCounter = document.getElementById('view-counter');
            const contactBtn = document.getElementById('contact-btn');
            const resetBtn = document.getElementById('reset-counter-btn');
            const propertyCards = document.querySelectorAll('.property-card');
            
            // Add click events to property cards
            propertyCards.forEach(card => {
                card.addEventListener('click', function() {
                    propertyViewCount++;
                    viewCounter.textContent = propertyViewCount;
                    
                    // Highlight clicked property
                    propertyCards.forEach(c => c.classList.remove('highlight'));
                    this.classList.add('highlight');
                    
                    // Change contact button text based on views
                    if (propertyViewCount >= 3) {
                        contactBtn.textContent = 'You seem interested! Contact Us Now!';
                        contactBtn.style.backgroundColor = '#dc2626';
                    }
                });
            });
            
            // Contact button click event
            contactBtn.addEventListener('click', function() {
                let message;
                if (propertyViewCount === 0) {
                    message = "Hi! I'd like to learn more about your properties.";
                } else if (propertyViewCount < 3) {
                    message = "Hello! I've viewed " + propertyViewCount + " property(s) and would like more information.";
                } else {
                    message = "Hi! I'm very interested! I've viewed " + propertyViewCount + " properties. Please contact me ASAP!";
                }
                
                alert(message);
            });
            
            // Reset counter button
            resetBtn.addEventListener('click', function() {
                propertyViewCount = 0;
                viewCounter.textContent = propertyViewCount;
                contactBtn.textContent = 'Contact Agent';
                contactBtn.style.backgroundColor = '#f59e0b';
                
                // Remove highlights
                propertyCards.forEach(card => card.classList.remove('highlight'));
            });
        }
        
        // Initialize all functions when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Show welcome message
            showWelcomeMessage();
            
            // Display property types in console
            displayPropertyTypes();
            
            // Analyze property prices
            analyzePropertyPrices();
            
            // Setup DOM interactions
            updatePriceDisplay();
            setupSearchButton();
            setupViewCounter();
            
            console.log("Housing website loaded successfully!");
            console.log("Click on property cards to increase the view counter!");
        });
    })()