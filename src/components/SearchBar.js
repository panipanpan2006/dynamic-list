export function createSearchBar(onSearch) {
    const container = document.createElement('div');
    container.className = 'mb-8';
    
    container.innerHTML = `
        <div class="relative max-w-2xl mx-auto">
        <input 
            type="text" 
            id="searchInput"
            placeholder="Cari event berdasarkan judul atau deskripsi..."
            class="w-full px-6 py-4 pr-12 text-lg rounded-2xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all shadow-lg"
        />
        <svg class="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        </div>
    `;
    
    const input = container.querySelector('#searchInput');
    input.addEventListener('input', (e) => onSearch(e.target.value));
    
    return container;
}