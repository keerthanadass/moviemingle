// --- MOCK DATA ---
// We export the data so it can be imported and used by other JavaScript files.

export const movies = [
    // Malayalam Movies
    { id: 1, type: 'movie', title: 'Aadujeevitham (The Goat Life)', category: 'Malayalam', description: 'An Indian labor migrant is stranded and forced into slavery in the harsh deserts of Saudi Arabia.', imageUrl: "movies/movies/adujeevitham.jpg", mediaUrl: 'https://www.youtube.com/embed/xjQKvhEi7NI' },
    { id: 2, type: 'movie', title: 'Aavesham', category: 'Malayalam', description: 'Three college students get unexpected help from a local gangster to solve a campus rivalry.', imageUrl: 'movies/movies/avesham.jpg', mediaUrl: 'https://www.youtube.com/embed/L0yEMl8PXnw' },
    { id: 3, type: 'movie', title: 'Lokah Chapter 1 ', category: 'Malayalam', description: 'The story centers on Chandra, a mysterious young woman who arrives in the modern metropolis of Bengaluru.', imageUrl: 'movies/movies/lokha chapter 1.jpg', mediaUrl: 'https://www.youtube.com/embed/uwfeRKhr7Io' },
    
    // Hindi Movies
    { id: 4, type: 'movie', title: '3 Idiots', category: 'Hindi', description: 'A heartwarming comedy about friendship, education, and following your dreams.', imageUrl: 'movies/movies/3 idiots.jpg', mediaUrl: 'https://www.youtube.com/embed/xvszmNXdM4w' },
    { id: 5, type: 'movie', title: 'Dangal', category: 'Hindi', description: 'The inspiring true story of wrestler Mahavir Singh Phogat and his daughters.', imageUrl: 'movies/movies/dangal.jpg', mediaUrl: 'https://www.youtube.com/embed/x_7YlGv9u1g' },
    { id: 6, type: 'movie', title: 'Gully Boy', category: 'Hindi', description: 'A street rapper from Mumbai dreams of making it big in the music industry.', imageUrl: 'movies/movies/gull boy.jpg', mediaUrl: 'https://www.youtube.com/embed/JfbxcD6biOk' },
    
    // English Movies
    { id: 7, type: 'movie', title: 'Inception', category: 'English', description: 'A mind-bending thriller about dreams within dreams and the power of the subconscious.', imageUrl: 'movies/movies/inception.jpg', mediaUrl: 'https://www.youtube.com/embed/YoHD9XEInc0' },
    { id: 8, type: 'movie', title: 'The Dark Knight', category: 'English', description: 'Batman faces his greatest challenge in the form of the chaotic Joker.', imageUrl: 'movies/movies/the dark knight .jpg', mediaUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY' },
    { id: 9, type: 'movie', title: 'Interstellar', category: 'English', description: 'A team of explorers travel through a wormhole in space to save humanity.', imageUrl: 'movies/movies/interstellar.jpg', mediaUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E' },
    
    // Tamil Movies
    { id: 10, type: 'movie', title: 'Vikram', category: 'Tamil', description: 'A high-octane action thriller featuring Kamal Haasan in a multi-layered role.', imageUrl: 'movies/movies/vikram.jpg', mediaUrl: 'https://www.youtube.com/embed/OKBMCL-frPU' },
    { id: 11, type: 'movie', title: 'Master', category: 'Tamil', description: 'A teacher takes on a gangster in this action-packed thriller starring Vijay.', imageUrl: 'movies/movies/master .jpg', mediaUrl: 'https://www.youtube.com/embed/UTiXQcrLlv4' },
    { id: 12, type: 'movie', title: 'Ponniyin Selvan', category: 'Tamil', description: 'An epic historical drama based on Kalki\'s famous novel about the Chola dynasty.', imageUrl: 'movies/movies/ps 1.jpg', mediaUrl: 'https://www.youtube.com/embed/D4qAQYlgZQs' },
    
    // Telugu Movies
    { id: 13, type: 'movie', title: 'RRR', category: 'Telugu', description: 'A fictional story about two legendary revolutionaries and their journey away from home.', imageUrl: 'movies/movies/RRR.jpg', mediaUrl: 'https://www.youtube.com/embed/GY4BgdUSpbE' },
    { id: 14, type: 'movie', title: 'Baahubali 2', category: 'Telugu', description: 'The epic conclusion to the Baahubali saga with stunning visuals and action.', imageUrl: 'movies/movies/Bahubali 2.jpg', mediaUrl: 'https://www.youtube.com/embed/G62HrubdD6o' },
    { id: 15, type: 'movie', title: 'Pushpa', category: 'Telugu', description: 'A sandalwood smuggler rises to power in this action-packed entertainer.', imageUrl: 'movies/movies/pushpa.jpg', mediaUrl: 'https://www.youtube.com/embed/pKctjlxbFDQ' },
];

export const music = [
    // Malayalam Music
    { id: 9, type: 'music', title: 'Kaavalaai Chekavar', artist: 'Deepak Dev', category: 'Malayalam', description: 'Powerful track from L2: Empuraan featuring Deepak Dev\'s signature style.', imageUrl: 'songs/kavalai_chekavar.jpg', mediaUrl: 'https://www.youtube.com/embed/IukLBvbicWk' },
    { id: 10, type: 'music', title: 'Azrael', artist: 'Deepak Dev', category: 'Malayalam', description: 'Intense and haunting composition from L2: Empuraan by Deepak Dev.', imageUrl: 'songs/azrael.jpg', mediaUrl: 'https://www.youtube.com/embed/uV4mfJ0p3_4' },
    { id: 11, type: 'music', title: 'Sancharame', artist: 'Deepak Dev', category: 'Malayalam', description: 'Melodic and emotional track from L2: Empuraan showcasing Deepak Dev\'s versatility.', imageUrl: 'songs/sancharame.jpg', mediaUrl: 'https://www.youtube.com/embed/pwMsBCO-1oQ' },
    
    // Hindi Music
    { id: 12, type: 'music', title: 'Dhun', artist: 'Arijit Singh', category: 'Hindi', description: 'Soulful melody from Saiyaara featuring Arijit Singh\'s mesmerizing vocals.', imageUrl: 'songs/dhun.jpg', mediaUrl: 'https://www.youtube.com/embed/cUmUOb7j3dc' },
    { id: 13, type: 'music', title: 'Barbaad', artist: 'Jubin Nautiyal', category: 'Hindi', description: 'Emotional track from Saiyaara with Jubin Nautiyal\'s heartfelt rendition.', imageUrl: 'songs/barbad.jpg', mediaUrl: 'https://www.youtube.com/embed/W1y8blwMLxY' },
    { id: 14, type: 'music', title: 'Saiyaara', artist: 'Faheem Abdullah', category: 'Hindi', description: 'Title track from Saiyaara featuring Faheem Abdullah\'s beautiful composition.', imageUrl: 'songs/saiyaara.jpg', mediaUrl: 'https://www.youtube.com/embed/rOUuGvJkBrQ' },
    
    // Tamil Music
    { id: 15, type: 'music', title: 'Monica', artist: 'Anirudh Ravichander & Sublahshini', category: 'Tamil', description: 'Catchy track featuring Anirudh Ravichander with Sublahshini and Asal Kolaar.', imageUrl: 'songs/monica.jpg', mediaUrl: 'https://www.youtube.com/embed/2qCpY38ompo' },
    { id: 16, type: 'music', title: 'Kanimaa', artist: 'Santhosh Narayanan & The Indian Choral Ensemble', category: 'Tamil', description: 'Beautiful choral composition by Santhosh Narayanan with The Indian Choral Ensemble.', imageUrl: 'songs/kanimaa.jpg', mediaUrl: 'https://www.youtube.com/embed/5CEXL8kfGL4' },
    { id: 17, type: 'music', title: 'Muththa Mazhai', artist: 'Dhee', category: 'Tamil', description: 'Melodic track by Dhee with a beautiful reprise version by Chinmayi Sripada.', imageUrl: 'songs/muththa_mazhai.jpg', mediaUrl: 'https://www.youtube.com/embed/bp49yk24Flw' },
    
    // English Music
    { id: 18, type: 'music', title: 'Man I Need', artist: 'Olivia Dean', category: 'English', description: 'Soulful track by Olivia Dean showcasing her unique vocal style and musicality.', imageUrl: 'songs/man_i_need.jpg', mediaUrl: 'https://www.youtube.com/embed/oIv_Y2RPQ_A' },
    { id: 19, type: 'music', title: 'Weeds', artist: 'Sugababes', category: 'English', description: 'Contemporary pop track from Sugababes featuring their signature harmonies.', imageUrl: 'songs/weeds.jpg', mediaUrl: 'https://www.youtube.com/embed/aglrswZJosc' },
    { id: 20, type: 'music', title: 'Sapphire', artist: 'Ed Sheeran', category: 'English', description: 'Beautiful fusion track by Ed Sheeran blending English with Punjabi elements.', imageUrl: 'songs/sapphire.jpg', mediaUrl: 'https://www.youtube.com/embed/JgDNFQ2RaLQ' },
];
