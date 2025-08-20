document.addEventListener('DOMContentLoaded', function() {
    const emailForm = document.querySelector('.email-form');
    if (emailForm) {
        emailForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('email-input');
            const email = emailInput.value.trim();
            if (!email) return;
            try {
                const response = await fetch('https://email-subscribe-app.vercel.app/api/subscribe', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email })
                });
                if (response.ok) {
                    alert('Thank you for subscribing!');
                    emailInput.value = '';
                } else {
                    alert('Subscription failed. Please try again.');
                }
            } catch (err) {
                alert('An error occurred. Please try again later.');
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', function() {
            const item = btn.parentElement;
            item.classList.toggle('active');
            faqQuestions.forEach(otherBtn => {
                if (otherBtn !== btn) {
                    otherBtn.parentElement.classList.remove('active');
                }
            });
        });
    });
});
const fetchMovies = async () => {
    const url = "https://api.imdbapi.dev/titles";
    const response = await fetch(url);
    const data = await response.json();
    const movieData = data.titles;
    console.log(movieData);

    renderHeroCarousel(movieData.slice(0, 5)); 
    renderMovieCarousels(movieData); 
};

const carouselTitles={
    1: "Popular Movies",
    2: "Top Rated Movies",
    3: "Action Movies",
    4: "Comedy Movies",
    5: "Drama Movies"
}

function renderHeroCarousel(movies) {
    const slidesContainer = document.querySelector('.carousel-slides');
    let currentIndex = 0;

    function renderSlides() {
        slidesContainer.innerHTML = '';
        if (movies.length > 0) {
            const movie = movies[currentIndex];
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            slide.innerHTML = `
                <div class="carousel-movie-details">
                    <p class="carousel-title">${movie.primaryTitle}</p>
                    <p class="carousel-plot">${movie.plot}</p>
                    <div>
                        <button class="carousel-info">Play</button>
                        <button class="carousel-info">More info</button>
                    </div>
                </div>
                <div class="shadow"></div>
                <img src="${movie.primaryImage?.url || ''}" alt="${movie.primaryTitle}" />
            `;
            slidesContainer.appendChild(slide);
        }
    }

    document.querySelector('.carousel-btn.prev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + movies.length) % movies.length;
        renderSlides();
    });

    document.querySelector('.carousel-btn.next').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % movies.length;
        renderSlides();
    });
    let autoplayInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % movies.length;
        renderSlides();
    }, 4000);

    slidesContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    slidesContainer.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % movies.length;
            renderSlides();
        }, 3000);
    });

    renderSlides();
}

function renderMovieCarousels(movies) {
    const carousels = [];
    for (let i = 0; i < 5; i++) {
        carousels.push(movies.slice(i * 10, (i + 1) * 10));
    }

    carousels.forEach((carouselMovies, idx) => {
        const carouselId = `carousel-${idx + 1}`;
        const container = document.getElementById(carouselId);
        if (container) {
            container.innerHTML = `
                <h2 class="movie-carousel-title">${carouselTitles[idx + 1]}</h2>
                <div class="carousel-images">
                    ${carouselMovies.map(movie => `
                        <div class="carousel-thumb">
                            <img src="${movie.primaryImage?.url || ''}" alt="${movie.primaryTitle}" />
                        </div>
                    `).join('')}
                </div>
            `;
        }
    });
}

fetchMovies();
