// menu items mock data
const menuItems = [
    {
        id: 1,
        name: 'Mixed Rice',
        price: 12,
        rating: 4.8,
        image: 'images/dish1.jpg',
        category: 'rice',
        spiceLevel: 'medium',
        page: 'mixed-rice.html'
    },
    {
        id: 2,
        name: 'Layered Cake',
        price: 8,
        rating: 4.9,
        image: 'images/dish2.webp',
        category: 'cake',
        spiceLevel: 'mild',
        page: 'layered-cake.html'
    },
    {
        id: 3,
        name: 'Icecream Sundae',
        price: 6,
        rating: 4.7,
        image: 'images/dish3.jpg',
        category: 'desserts',
        spiceLevel: 'mild',
        page: 'icecream-sundae.html'
    },
    {
        id: 4,
        name: 'Roast Chicken',
        price: 14,
        rating: 4.9,
        image: 'images/curries-icon.jpg',
        category: 'curries',
        spiceLevel: 'spicy',
        page: 'roast-chicken.html'
    },
    {
        id: 5,
        name: 'Seafood Noodles Soup',
        price: 13,
        rating: 4.6,
        image: 'images/noodles-icon.jpg',
        category: 'noodles',
        spiceLevel: 'medium',
        page: 'seafood-noodles.html'
    },
    {
        id: 6,
        name: 'Creamy Cheese Pasta',
        price: 11,
        rating: 4.8,
        image: 'images/pasta-icon.webp',
        category: 'pasta',
        spiceLevel: 'mild',
        page: 'cheese-pasta.html'
    }
];

// store menu items in localStorage
localStorage.setItem('menuItems', JSON.stringify(menuItems));

let filteredItems = [...menuItems];

// display menu items
function displayMenuItems(items) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    if (items.length === 0) {
        menuGrid.innerHTML = '<div class="empty-state"><h2>No items found</h2><p>Try adjusting your filters</p></div>';
        return;
    }
    items.forEach(item => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-item-card';
        menuCard.onclick = function() {
            window.location.href = item.page;
        };
        
        menuCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-info">
                <h3 class="menu-item-name">${item.name}</h3>
                <div class="menu-item-rating">
                    <span class="rating-star">★</span>
                    <span class="rating-value">${item.rating}</span>
                </div>
            </div>
            <p class="menu-item-price">$${item.price}</p>
        `;
        
        menuGrid.appendChild(menuCard);
    });
}

// filter menu items
function filterMenuItems() {
    const selectedFilters = {
        category: [],
        spice: [],
        price: []
    };
    
    // collect all selected filters
    document.querySelectorAll('.filter-checkbox:checked').forEach(checkbox => {
        const filterType = checkbox.dataset.filter;
        const filterValue = checkbox.value;
        selectedFilters[filterType].push(filterValue);
    });
    
    // filtering items
    filteredItems = menuItems.filter(item => {
        //  category filter
        if (selectedFilters.category.length > 0 && !selectedFilters.category.includes(item.category)) {
            return false;
        }

        // spice level filter
        if (selectedFilters.spice.length > 0 && !selectedFilters.spice.includes(item.spiceLevel)) {
            return false;
        }
        
        // price filter
        if (selectedFilters.price.length > 0) {
            let priceMatch = false;
            selectedFilters.price.forEach(priceRange => {
                const [min, max] = priceRange.split('-').map(Number);
                if (item.price >= min && item.price <= max) {
                    priceMatch = true;
                }
            });
            if (!priceMatch) return false;
        }
        
        return true;
    });

     displayMenuItems(filteredItems);
}

// search 
function searchMenuItems() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm === '') {
        filterMenuItems();
        return;
    }
    
    const searchResults = filteredItems.filter(item => {
        return item.name.toLowerCase().includes(searchTerm) ||
               item.category.toLowerCase().includes(searchTerm);
    });
    
    displayMenuItems(searchResults);
}

// event listeners

document.addEventListener('DOMContentLoaded', function() {
    displayMenuItems(menuItems);
    
    //filter change
    document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', filterMenuItems);
    });
    
    // search
    document.getElementById('searchBtn').addEventListener('click', searchMenuItems);
    
    document.getElementById('searchInput').addEventListener('input', function() {
        if (this.value === '') {
            filterMenuItems();
        }
    });

    // allow enter for search
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchMenuItems();
        }
    });
});