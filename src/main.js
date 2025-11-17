import './style.css';
import { events } from './data/items.js';
import { createEventCard } from './components/EventCard.js';
import { createSearchBar } from './components/SearchBar.js';

class EventApp {
    constructor() {
        this.events = events;
        this.filteredEvents = events;
        this.init();
    }

    init() {
        const app = document.getElementById('app');
        app.innerHTML = '';
        
        // Header
        const header = this.createHeader();
        app.appendChild(header);
        
        // Search Bar
        const searchBar = createSearchBar((query) => this.handleSearch(query));
        app.appendChild(searchBar);
        
        // Event Grid Container
        this.gridContainer = document.createElement('div');
        this.gridContainer.id = 'eventGrid';
        this.gridContainer.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4';
        app.appendChild(this.gridContainer);
        
        // Stats
        this.statsContainer = document.createElement('div');
        this.statsContainer.className = 'text-center mt-8 text-gray-600';
        app.appendChild(this.statsContainer);
        
        this.render();
    }

    createHeader() {
        const header = document.createElement('header');
        header.className = 'text-center py-12 px-4';
        header.innerHTML = `
        <h1 class="text-6xl font-bold mb-4 gradient-text">
            🎯 Campus Events Hub
        </h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Temukan berbagai event menarik di kampus dan jangan sampai ketinggalan!
        </p>
        `;
        return header;
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        if (searchTerm === '') {
        this.filteredEvents = this.events;
        } else {
        this.filteredEvents = this.events.filter(event => 
            event.title.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm) ||
            event.category.toLowerCase().includes(searchTerm)
        );
        }
        
        this.render();
    }

    render() {
        this.gridContainer.innerHTML = '';
        
        if (this.filteredEvents.length === 0) {
        this.gridContainer.innerHTML = `
            <div class="col-span-full text-center py-16">
            <div class="text-6xl mb-4">😕</div>
            <h3 class="text-2xl font-bold text-gray-700 mb-2">Event tidak ditemukan</h3>
            <p class="text-gray-500">Coba kata kunci lain</p>
            </div>
        `;
        } else {
        this.filteredEvents.forEach(event => {
            const card = createEventCard(event);
            this.gridContainer.appendChild(card);
        });
        }
        
        this.updateStats();
    }

    updateStats() {
        this.statsContainer.innerHTML = `
        <p class="font-semibold">
            Menampilkan <span class="text-purple-600">${this.filteredEvents.length}</span> dari 
            <span class="text-purple-600">${this.events.length}</span> event
        </p>
        `;
    }
}

// Initialize app
new EventApp();