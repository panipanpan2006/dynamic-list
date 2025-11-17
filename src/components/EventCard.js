export function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl shadow-lg p-6 card-hover border-2 border-transparent hover:border-purple-300';
    
    const formattedDate = new Date(event.date).toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <div class="text-5xl mb-4">${event.image}</div>
        <div class="flex items-center gap-2 mb-3">
        <span class="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full">
            ${event.category}
        </span>
        </div>
        <h3 class="text-2xl font-bold mb-2 gradient-text">${event.title}</h3>
        <p class="text-gray-600 mb-4 line-clamp-3">${event.description}</p>
        <div class="flex items-center text-sm text-gray-500">
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
        ${formattedDate}
        </div>
    `;
    
    return card;
}