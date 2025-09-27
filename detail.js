// Import data from our dedicated data file
import { movies, music } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const detailContainer = document.getElementById('detail-container');

    const renderDetails = (item) => {
        if (!item) {
            detailContainer.innerHTML = `<p class="text-center text-xl text-red-400">Content not found.</p>`;
            return;
        }

        const isMusic = item.type === 'music';
        document.title = `${item.title} | MediaVerse`; // Update page title

        detailContainer.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 fade-in">
                <div class="md:col-span-1">
                    <img src="${item.imageUrl}" alt="${item.title}" class="rounded-lg w-full ${isMusic ? 'aspect-square' : 'aspect-[2/3]'} object-cover shadow-2xl glow-red-strong">
                </div>
                <div class="md:col-span-2">
                    <h2 class="text-4xl lg:text-5xl font-bold mb-2 text-glow-red-strong">${item.title}</h2>
                    ${isMusic ? `<p class="text-2xl text-red-300 mb-4">${item.artist}</p>` : ''}
                    <p class="text-red-200 mb-6 max-w-2xl">${item.description}</p>
                    <span class="inline-block bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm font-medium mb-8 border border-red-500/30 glow-red">${item.category}</span>
                    
                    <h3 class="text-2xl font-semibold mb-4 text-glow-red">${isMusic ? 'Listen Now' : 'Watch Trailer'}</h3>
                     <div class="aspect-video rounded-lg overflow-hidden border-2 border-red-500/50 glow-red">
                        <iframe width="100%" height="100%" src="${item.mediaUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                </div>
            </div>
        `;
    };

    const init = () => {
        // Get query params from URL
        const params = new URLSearchParams(window.location.search);
        const type = params.get('type');
        const id = parseInt(params.get('id'), 10);

        let item;
        const allContent = [...movies, ...music];
        
        if (id && type) {
           item = allContent.find(i => i.id === id && i.type === type);
        }

        setTimeout(() => {
             renderDetails(item);
             lucide.createIcons();
        }, 500); // Simulate loading time
    };

    init();
});
