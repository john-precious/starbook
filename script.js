// Updated celebrity data with more categories
const celebrities = [
    // Actors
    {
        id: 1,
        name: "Chris Evans",
        category: "Actor",
        price: "$200,000 - $500,000",
        bio: "Best known for playing Captain America in the Marvel Cinematic Universe.",
        image: "https://th.bing.com/th/id/OIP.TeVLBIOk-pV4JPBtut9dFwAAAA?w=201&h=300&c=10&rs=1&bgcl=fffffe&r=0&o=6&pid=23.1"
    },
    {
        id: 2,
        name: "Zendaya",
        category: "Actor",
        price: "$150,000 - $400,000",
        bio: "Emmy-winning actress known for Euphoria and Spider-Man films.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Zendaya_-_2019_by_Glenn_Francis.jpg/250px-Zendaya_-_2019_by_Glenn_Francis.jpg"
    },
    
    // Musicians
    {
        id: 3,
        name: "Taylor Swift",
        category: "Musician",
        price: "$1,000,000+",
        bio: "Multi-Grammy award winning singer-songwriter and global pop icon.",
        image: "https://www.bing.com/th/id/OIP.Ha68ba6j0TIZoW_kATrZPQHaD4?w=259&h=128&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
    },
    {
        id: 4,
        name: "The Weeknd",
        category: "Musician",
        price: "$500,000 - $800,000",
        bio: "Grammy-winning R&B and pop superstar known for his distinctive voice.",
        image: "https://th.bing.com/th/id/OIP.byu4wb3Ag5IKYqZcJT_eXwHaHa?w=119&h=104&c=7&bgcl=75ba0b&r=0&o=6&pid=13.1"
    },
    
    // Athletes
    {
        id: 5,
        name: "Serena Williams",
        category: "Athlete",
        price: "$100,000 - $250,000",
        bio: "Considered one of the greatest tennis players of all time.",
        image: "https://www.bing.com/th/id/OIP.H98mhJBRS8PRmdc75CZzGQHaFj?w=169&h=128&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
    },
    {
        id: 6,
        name: "LeBron James",
        category: "Athlete",
        price: "$500,000 - $1,000,000",
        bio: "NBA superstar and cultural icon with massive global influence.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/LeBron_James%2C_25_November_2023_02_%28cropped_2%29.jpg/250px-LeBron_James%2C_25_November_2023_02_%28cropped_2%29.jpg"
    },
    
    // Comedians
    {
        id: 7,
        name: "Kevin Hart",
        category: "Comedian",
        price: "$300,000 - $700,000",
        bio: "Stand-up comedian and actor known for his energetic humor.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Kevin_Hart_2014_%28cropped_2%29.jpg/250px-Kevin_Hart_2014_%28cropped_2%29.jpg"
    },
    {
        id: 8,
        name: "Ali Wong",
        category: "Comedian",
        price: "$100,000 - $300,000",
        bio: "Stand-up comedian, actress, and writer known for her bold humor.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Ali_Wong_2012.jpg/250px-Ali_Wong_2012.jpg"
    },
    
    // Influencers
    {
        id: 9,
        name: "MrBeast",
        category: "Influencer",
        price: "$500,000 - $1,000,000",
        bio: "YouTube megastar known for extravagant philanthropy and challenges.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Mrbeast_in_2025_1.png/250px-Mrbeast_in_2025_1.png"
    },
    {
        id: 10,
        name: "Charli D'Amelio",
        category: "Influencer",
        price: "$200,000 - $500,000",
        bio: "TikTok's most-followed creator and professional dancer.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Charli_D%27Amelio_3.jpg/250px-Charli_D%27Amelio_3.jpg"
    },
    
    // Chefs
    {
        id: 11,
        name: "Gordon Ramsay",
        category: "Chef",
        price: "$500,000 - $1,000,000",
        bio: "World-renowned chef, restaurateur, and television personality.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/ChefRamsay_%28cropped%29.jpg/250px-ChefRamsay_%28cropped%29.jpg"

},
    {
        id: 12,
        name: "Martha Stewart",
        category: "Chef/Lifestyle",
        price: "$250,000 - $500,000",
        bio: "Lifestyle guru, businesswoman, and television personality.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Martha_Stewart_%2848926315347%29_%28cropped%29.jpg/250px-Martha_Stewart_%2848926315347%29_%28cropped%29.jpg"
    },
    
    // Business Leaders
    {
        id: 13,
        name: "Elon Musk",
        category: "Business Leader",
        price: "$1,000,000+",
        bio: "Tech entrepreneur and CEO of Tesla and SpaceX.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg/250px-USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg"
    },
    {
        id: 14,
        name: "Oprah Winfrey",
        category: "Media Mogul",
        price: "$1,000,000+",
        bio: "Media executive, actress, talk show host, and philanthropist.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Oprah_Winfrey_2016.jpg/250px-Oprah_Winfrey_2016.jpg"
    },
    
    // Reality TV Stars
    {
        id: 15,
        name: "Kim Kardashian",
        category: "Reality TV Star",
        price: "$500,000 - $1,000,000",
        bio: "Media personality, socialite, and businesswoman.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Kim_Kardashian_West_2014.jpg/250px-Kim_Kardashian_West_2014.jpg"
    },
    {
        id: 16,
        name: "Kylie Jenner",
        category: "Reality TV Star/Business",
        price: "$1,000,000+",
        bio: "Youngest self-made billionaire and cosmetics mogul.",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Kylie_Jenner2_%28cropped%29.png/250px-Kylie_Jenner2_%28cropped%29.png"
    }
];


// Add this after the celebrity data
const categories = [
    "All",
    "Actor",
    "Musician",
    "Athlete",
    "Comedian",
    "Influencer",
    "Chef",
    "Business Leader",
    "Reality TV Star"
];


// Updated testimonials
const testimonials = [
    {
        id: 1,
        quote: "Booking through StarBook was seamless. The celebrity showed up on time and made our corporate event unforgettable!",
        name: "Sarah Johnson",
        company: "Tech Innovations Inc.",
        category: "Corporate"
    },
    {
        id: 2,
        quote: "I was skeptical at first, but StarBook delivered exactly what they promised. Our wedding had a surprise performance that left everyone speechless!",
        name: "Michael Chen",
        company: "",
        category: "Wedding"
    },
    {
        id: 3,
        quote: "As an event planner, I rely on StarBook for celebrity bookings. They always negotiate the best rates and handle all the logistics.",
        name: "Emily Rodriguez",
        company: "Premiere Events",
        category: "Corporate"
    },
    {
        id: 4,
        quote: "Having a celebrity chef at our restaurant opening generated incredible buzz and media coverage worth every penny.",
        name: "David Park",
        company: "Gourmet Ventures",
        category: "Restaurant"
    },
    {
        id: 5,
        quote: "The influencer we booked through StarBook tripled our social media engagement and sales during the campaign period.",
        name: "Lisa Thompson",
        company: "Social Media Marketing Co.",
        category: "Marketing"
    }
];



// Add this function to create category filters
function createCategoryFilters() {
    const filterContainer = document.createElement('div');
    filterContainer.className = 'category-filters';
    
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.textContent = category;
        button.setAttribute('data-category', category);
        button.addEventListener('click', filterCelebrities);
        filterContainer.appendChild(button);
    
    });
}



// DOM Elements

const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('nav ul');
const celebrityGrid = document.getElementById('celebrityGrid');
const celebritySelect = document.getElementById('celebrity');
const bookingForm = document.getElementById('bookingForm');
const modal = document.getElementById('bookingModal');
const closeModal = document.querySelector('.close-modal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const testimonialSlider = document.getElementById('testimonialSlider');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navUl.classList.toggle('active');
});

// Populate Celebrity Grid
function populateCelebrityGrid() {
    celebrityGrid.innerHTML = '';
    celebrities.forEach(celebrity => {
        const celebrityCard = document.createElement('div');
        celebrityCard.className = 'celebrity-card';
        celebrityCard.innerHTML = `
            <div class="celebrity-img">

<img src="${celebrity.image}" alt="${celebrity.name}">
            </div>
            <div class="celebrity-info">
                <h3>${celebrity.name}</h3>
                <p>${celebrity.bio}</p>
                <p class="price">${celebrity.price}</p>
                <button class="cta-button book-celebrity" data-id="${celebrity.id}">Book Now</button>
            </div>
        `;
        celebrityGrid.appendChild(celebrityCard);
    });

    // Add event listeners to book buttons
    document.querySelectorAll('.book-celebrity').forEach(button => {
        button.addEventListener('click', (e) => {
            const celebId = parseInt(e.target.getAttribute('data-id'));
            const celebrity = celebrities.find(c => c.id === celebId);
            if (celebrity) {
                celebritySelect.value = celebId;
                document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}


// Populate Celebrity Select Options
function populateCelebritySelect() {
    celebritySelect.innerHTML = '<option value="">-- Select --</option>';
    celebrities.forEach(celebrity => {
        const option = document.createElement('option');
        option.value = celebrity.id;
        option.textContent = `${celebrity.name} (${celebrity.category})`;
        celebritySelect.appendChild(option);
    });
}

// Populate Testimonials
function populateTestimonials() {
    testimonialSlider.innerHTML = '';
    testimonials.forEach(testimonial => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.innerHTML = `
            <p>"${testimonial.quote}"</p>
            <p class="client-name">${testimonial.name}${testimonial.company ? `, ${testimonial.company}` : ''}</p>
        `;
        testimonialSlider.appendChild(slide);
    });
}

// Form Submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        celebrity: celebritySelect.options[celebritySelect.selectedIndex].text,
        eventType: document.getElementById('event-type').value,
        date: document.getElementById('date').value,
        budget: document.getElementById('budget').value,
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        details: document.getElementById('details').value
    };
    
    // Here you would typically send the data to a server
    console.log('Booking submitted:', formData);
    
    // Show confirmation modal
    document.getElementById('modalTitle').textContent = 'Booking Request Received';
    document.getElementById('modalMessage').textContent = 'Thank you for your booking request. Our team will contact you within 24 hours to discuss the details.';
    modal.style.display = 'flex';
    
    // Reset form
    bookingForm.reset();
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
    };
    
    // Here you would typically send the data to a server
    console.log('Contact form submitted:', formData);
    
    // Show confirmation modal
    document.getElementById('modalTitle').textContent = 'Message Sent';
    document.getElementById('modalMessage').textContent = 'Thank you for your message. We will get back to you as soon as possible.';
    modal.style.display = 'flex';
    
    // Reset form
    document.getElementById('contactForm').reset();
});

// Modal Close
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

modalCloseBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    populateCelebrityGrid();
    populateCelebritySelect();
    populateTestimonials();
    
    // Simple testimonial slider functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    
    function showSlide(n) {
        slides.forEach(slide => slide.style.display = 'none');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].style.display = 'block';
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Show first slide initially
    showSlide(0);
    
    // Auto-advance slides every 5 seconds
    setInterval(nextSlide, 5000);
});









