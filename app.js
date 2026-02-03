// Mock Data Configuration
const properties = [
    {
        id: 1,
        title: "The Grand Pavilion",
        location: "Kebayoran Baru, Jakarta Selatan",
        price: "Rp 25.500.000.000",
        type: "Rumah Mewah",
        beds: 5,
        baths: 6,
        area: "850m²",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
        status: "Dijual"
    },
    {
        id: 2,
        title: "Skyline Penthouse",
        location: "Sudirman, Jakarta Pusat",
        price: "Rp 18.200.000.000",
        type: "Apartemen",
        beds: 3,
        baths: 3,
        area: "320m²",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        status: "Hot Deal"
    },
    {
        id: 3,
        title: "Villa Serene",
        location: "Canggu, Bali",
        price: "Rp 12.000.000.000",
        type: "Villa",
        beds: 4,
        baths: 5,
        area: "500m²",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
        status: "Dijual"
    },
    {
        id: 4,
        title: "Minimalist Harmony",
        location: "BSD City, Tangerang",
        price: "Rp 4.800.000.000",
        type: "Rumah Mewah",
        beds: 4,
        baths: 3,
        area: "240m²",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        status: "Baru"
    },
    {
        id: 5,
        title: "Lakeside Reserve",
        location: "Sentul City, Bogor",
        price: "Rp 8.500.000.000",
        type: "Rumah Mewah",
        beds: 4,
        baths: 4,
        area: "400m²",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        status: "Eksklusif"
    },
    {
        id: 6,
        title: "Urban Loft Citra",
        location: "Kuningan, Jakarta Selatan",
        price: "Rp 3.500.000.000",
        type: "Apartemen",
        beds: 2,
        baths: 1,
        area: "85m²",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
        status: "Sewa"
    }
];

// Elements
const grid = document.getElementById('property-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Render Function
function renderProperties(data) {
    grid.innerHTML = '';
    
    data.forEach(property => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.innerHTML = `
            <div class="card-image">
                <img src="${property.image}" alt="${property.title}" loading="lazy">
                <span class="status-badge">${property.status}</span>
            </div>
            <div class="card-content">
                <span class="card-price">${property.price}</span>
                <h3 class="card-title">${property.title}</h3>
                <div class="card-location">
                    <span>📍</span> ${property.location}
                </div>
                <div class="card-features">
                    <div class="feature"><span>🛏️</span> ${property.beds} Tidur</div>
                    <div class="feature"><span>🚿</span> ${property.baths} Mandi</div>
                    <div class="feature"><span>📐</span> ${property.area}</div>
                </div>
                <button class="card-btn" onclick="viewDetails(${property.id})">Lihat Detail</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Function logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');
        
        const filter = btn.innerText;
        
        if (filter === 'Semua') {
            renderProperties(properties);
        } else {
            const filtered = properties.filter(p => p.type === filter);
            renderProperties(filtered);
        }
    });
});

// View Details "Mock" Action
window.viewDetails = function(id) {
    const property = properties.find(p => p.id === id);
    if(property) {
        alert(`Anda tertarik dengan ${property.title}?\n\nHubungi agen kami segera untuk penawaran spesial di harga ${property.price}.`);
    }
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderProperties(properties);
    
    // Simple console intro
    console.log("LuxeEstate Property Agent Loaded.");
});
