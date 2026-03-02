// Photo collections for each country
const countryPhotos = {
    Thailand: [
        { url: 'https://i.pinimg.com/1200x/f7/b2/4b/f7b24b5f77cffea30eb76354cda214fa.jpg', location: 'Bangkok', desc: 'Floating markets' },
        { url: 'https://i.pinimg.com/1200x/ac/95/ff/ac95ffec2bce8df3fde638d3d180ceb1.jpg', location: 'Chiang Mai', desc: 'Mountain temples' },
        { url: 'https://i.pinimg.com/1200x/70/73/27/707327c07ff1a9666bb6eaa8b1cc279b.jpg', location: 'Phuket', desc: 'Crystal waters' },
        { url: 'https://images.pexels.com/photos/33200448/pexels-photo-33200448.jpeg', location: 'Koh Samui', desc: 'Tropical paradise' },
        { url: 'https://i.pinimg.com/1200x/93/91/bb/9391bb1e11aa78ea09e94a49510fb0b1.jpg', location: 'Ayutthaya', desc: 'Ancient ruins' },
        { url: 'https://i.pinimg.com/1200x/a7/f2/88/a7f288a7dd780f097c224123096748dd.jpg', location: 'Pai', desc: 'Mountain views' }
    ],
    Norway: [
        { url: 'https://i.pinimg.com/1200x/3a/48/7d/3a487d7a4d08b50e1b1969e30d1678c4.jpg', location: 'Tromsø', desc: 'Northern lights' },
        { url: 'https://i.pinimg.com/736x/5c/48/94/5c4894c299d9ae2854b6fe71c1a8f167.jpg', location: 'Lofoten', desc: 'Fjord views' },
        { url: 'https://i.pinimg.com/1200x/b9/df/d7/b9dfd793d7f9c59ebf7da433c197eaeb.jpg', location: 'Bergen', desc: 'Colorful houses' },
        { url: 'https://i.pinimg.com/1200x/bf/ed/32/bfed32c9e27bd84b6d6ada1fdc65fb90.jpg', location: 'Oslo', desc: 'Modern architecture' },
        { url: 'https://images.pexels.com/photos/12789638/pexels-photo-12789638.jpeg', location: 'Geiranger', desc: 'Waterfalls' },
        { url: 'https://i.pinimg.com/1200x/ce/8b/e2/ce8be2f8195c938352bc53cabd3c6ea3.jpg', location: 'Stavanger', desc: 'Coastal views' }
    ],
    Canada: [
        { url: 'https://i.pinimg.com/1200x/68/6b/e0/686be0fde72b56017d9f177ea51a18cc.jpg', location: 'Banff', desc: 'Lake Louise' },
        { url: 'https://i.pinimg.com/1200x/85/e3/da/85e3da7691f8c80e3aa83eefbfd3889b.jpg', location: 'Jasper', desc: 'Mountain peaks' },
        { url: 'https://i.pinimg.com/1200x/4d/5e/f9/4d5ef94f9a038da39c34db143e5b98e0.jpg', location: 'Vancouver', desc: 'Ocean and mountains' },
        { url: 'https://i.pinimg.com/1200x/c3/0d/66/c30d6667f071aad6e6d27e4a0425788f.jpg', location: 'Toronto', desc: 'City skyline' },
        { url: 'https://i.pinimg.com/1200x/75/d9/09/75d90940a2164a5786ec9821d1bf7f96.jpg', location: 'Whistler', desc: 'Winter sports' },
        { url: 'https://i.pinimg.com/1200x/f8/e4/6c/f8e46caebf433bb7a53ac970644fad87.jpg', location: 'Yukon', desc: 'Northern lights' }
    ],
    Greece: [
        { url: 'https://i.pinimg.com/1200x/12/e0/c6/12e0c6c92da1b4d4c1dec82fed0e41d5.jpg', location: 'Santorini', desc: 'White buildings' },
        { url: 'https://i.pinimg.com/1200x/8e/58/b5/8e58b54205dd378cbfc85d9d0e354423.jpg', location: 'Mykonos', desc: 'Windmills' },
        { url: 'https://i.pinimg.com/1200x/91/85/62/918562466630d98f2c0ff35068c399aa.jpg', location: 'Athens', desc: 'Acropolis' },
        { url: 'https://i.pinimg.com/1200x/8d/dd/c8/8dddc860e4563e89fddde198e7e5c873.jpg', location: 'Crete', desc: 'Beaches' },
        { url: 'https://i.pinimg.com/1200x/c8/4d/b0/c84db0e1ec3c554900bafc9af8b65378.jpg', location: 'Rhodes', desc: 'Medieval city' },
        { url: 'https://i.pinimg.com/1200x/2f/22/f9/2f22f932f8428e55f7c94c28b3d2858d.jpg', location: 'Zakynthos', desc: 'Shipwreck beach' }
    ],
    Italy: [
        { url: 'https://i.pinimg.com/1200x/49/c0/eb/49c0ebec4ba623924bf2ac0623f39c68.jpg', location: 'Rome', desc: 'Colosseum' },
        { url: 'https://i.pinimg.com/1200x/23/b2/36/23b236b1c5c0ffef07601b283b266ff1.jpg', location: 'Venice', desc: 'Canals' },
        { url: 'https://i.pinimg.com/1200x/7a/ed/24/7aed244d35436374d5cbca19b38ee0b9.jpg', location: 'Florence', desc: 'Duomo' },
        { url: 'https://i.pinimg.com/1200x/c6/83/b1/c683b1ed6266b7c80ba3cb96ee310a65.jpg', location: 'Milan', desc: 'Cathedral' },
        { url: 'https://i.pinimg.com/1200x/b5/9d/7e/b59d7e8e6b109a0e2fe1f4de8d8e65f6.jpg', location: 'Cinque Terre', desc: 'Coastal villages' },
        { url: 'https://i.pinimg.com/1200x/0b/df/f0/0bdff0cfd1b9a3e2344cf9bcc3a417c6.jpg', location: 'Amalfi', desc: 'Coast views' }
    ]
};

// State variables
let currentCountry = 'Thailand';
let currentPhotos = [...countryPhotos.Thailand];
let currentIndex = 0;

// DOM Elements - Actualizat pentru noul layout
const albumTitle = document.getElementById('albumTitle');
const mainPhoto = document.getElementById('mainPhoto');
const photoInfo = document.getElementById('photoInfo');
const thumbnailGrid = document.getElementById('thumbnailGrid');
const prevBtn = document.getElementById('prevPhoto');
const nextBtn = document.getElementById('nextPhoto');
const shuffleBtn = document.getElementById('shuffleBtn');
const sortBtn = document.getElementById('sortBtn');
const menuItems = document.querySelectorAll('.menu-item'); 
const modal = document.getElementById('photoModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.getElementById('closeModal');

// Initialize album
function initAlbum() {
    updateDisplay();
    setupEventListeners();
}

// Update display based on current index
function updateDisplay() {
    if (currentPhotos.length === 0) return;
    
    const photo = currentPhotos[currentIndex];
    mainPhoto.src = photo.url;
    photoInfo.innerHTML = `<strong>${photo.location}</strong> - ${photo.desc}`;
    
    updateThumbnails();
    updateActiveMenuItem(); 
}

// Update thumbnails
function updateThumbnails() {
    thumbnailGrid.innerHTML = currentPhotos.map((photo, index) => `
        <div class="thumbnail ${index === currentIndex ? 'active' : ''}" onclick="goToPhoto(${index})">
            <img src="${photo.url}" alt="${photo.location}">
        </div>
    `).join('');
}

// Update active menu item - Actualizat pentru .menu-item
function updateActiveMenuItem() {
    menuItems.forEach(item => {
        const country = item.dataset.country;
        if (country === currentCountry) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Navigation functions
function nextPhoto() {
    if (currentPhotos.length === 0) return;
    currentIndex = (currentIndex + 1) % currentPhotos.length;
    updateDisplay();
    animatePhoto('slide-left');
}

function prevPhoto() {
    if (currentPhotos.length === 0) return;
    currentIndex = (currentIndex - 1 + currentPhotos.length) % currentPhotos.length;
    updateDisplay();
    animatePhoto('slide-right');
}

function goToPhoto(index) {
    if (index >= 0 && index < currentPhotos.length) {
        currentIndex = index;
        updateDisplay();
        animatePhoto('fade');
    }
}

// Animation function
function animatePhoto(animation) {
    mainPhoto.style.animation = 'none';
    mainPhoto.offsetHeight; // Trigger reflow
    mainPhoto.style.animation = `${animation} 0.3s ease`;
    
    // Remove animation after it completes
    setTimeout(() => {
        mainPhoto.style.animation = '';
    }, 300);
}

// Country selection - Actualizat pentru titlu mai scurt
function selectCountry(country) {
    currentCountry = country;
    currentPhotos = [...countryPhotos[country]];
    currentIndex = 0;
    albumTitle.innerHTML = getCountryFlag(country) + ' ' + country; 
    updateDisplay();
}

// Get country flag emoji
function getCountryFlag(country) {
    const flags = {
        Thailand: '🇹🇭',
        Norway: '🇳🇴',
        Canada: '🇨🇦',
        Greece: '🇬🇷',
        Italy: '🇮🇹'
    };
    return flags[country] || '🌍';
}

// Shuffle photos
function shufflePhotos() {
    currentPhotos = [...currentPhotos].sort(() => Math.random() - 0.5);
    currentIndex = 0;
    updateDisplay();
    animatePhoto('fade');
}

// Sort photos by location
function sortPhotos() {
    currentPhotos.sort((a, b) => a.location.localeCompare(b.location));
    currentIndex = 0;
    updateDisplay();
    animatePhoto('fade');
}

// Modal functions
function openModal() {
    const photo = currentPhotos[currentIndex];
    modalImage.src = photo.url;
    modalCaption.textContent = `${photo.location} - ${photo.desc}`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Setup event listeners - Actualizat pentru menuItems
function setupEventListeners() {
    // Navigation arrows
    prevBtn.addEventListener('click', prevPhoto);
    nextBtn.addEventListener('click', nextPhoto);
    
    // Control buttons
    shuffleBtn.addEventListener('click', shufflePhotos);
    sortBtn.addEventListener('click', sortPhotos);
    
    // Menu items - Schimbat din countryCards în menuItems
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const country = item.dataset.country;
            selectCountry(country);
        });
    });
    
    // Main photo click for modal
    mainPhoto.addEventListener('click', openModal);
    
    // Modal close
    closeModal.addEventListener('click', closeModalFunc);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevPhoto();
        } else if (e.key === 'ArrowRight') {
            nextPhoto();
        } else if (e.key === 'Escape') {
            closeModalFunc();
        }
    });
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slide-left {
        from {
            opacity: 0.5;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slide-right {
        from {
            opacity: 0.5;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fade {
        from {
            opacity: 0.5;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize on load
window.addEventListener('load', initAlbum);