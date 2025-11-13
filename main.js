class Slider {
    constructor(sliderElement, options = {}) {
        this.slider = sliderElement;
        this.slides = Array.from(sliderElement.querySelectorAll('.slide'));
        this.indicatorsContainer = sliderElement.querySelector('.slider-indicators');
        this.prevButton = sliderElement.querySelector('.prev-btn');
        this.nextButton = sliderElement.querySelector('.next-btn');
        this.pauseButton = sliderElement.querySelector('.pause-btn');
        this.currentIndex = 0;
        this.autoSlideInterval = null;
        this.isAutoSliding = true;
        this.slideIntervalTime = options.intervalTime || 3000;

        this.init();
    }

    init() {
        this.createIndicators();
        this.updateSlide();
        this.addEventListeners();
        this.startAutoSlide();
    }

    createIndicators() {
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('span');
            indicator.addEventListener('click', () => this.goToSlide(index));
            this.indicatorsContainer.appendChild(indicator);
        });
    }

    updateSlide() {
        const slideWidth = this.slides[0].offsetWidth;
        this.slider.querySelector('.slider').style.transform = `translateX(-${this.currentIndex * slideWidth}px)`;

        // Update active indicator
        const indicators = this.indicatorsContainer.querySelectorAll('span');
        indicators.forEach(indicator => indicator.classList.remove('active'));
        indicators[this.currentIndex].classList.add('active');
    }

    goToSlide(index) {
        if (index >= 0 && index < this.slides.length) {
            this.currentIndex = index;
            this.updateSlide();
        }
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.updateSlide();
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.updateSlide();
    }

    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => this.nextSlide(), this.slideIntervalTime);
    }

    stopAutoSlide() {
        clearInterval(this.autoSlideInterval);
        this.isAutoSliding = false;
    }

    toggleAutoSlide() {
        if (this.isAutoSliding) {
            this.stopAutoSlide();
            this.pauseButton.textContent = 'Відновити';
        } else {
            this.startAutoSlide();
            this.pauseButton.textContent = 'Пауза';
        }
        this.isAutoSliding = !this.isAutoSliding;
    }

    addEventListeners() {
        this.nextButton.addEventListener('click', () => this.nextSlide());
        this.prevButton.addEventListener('click', () => this.prevSlide());
        this.pauseButton.addEventListener('click', () => this.toggleAutoSlide());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') this.nextSlide();
            if (e.key === 'ArrowLeft') this.prevSlide();
        });

        // Touch and Mouse Drag for mobile & desktop
        let startX = 0;
        let isDragging = false;

        this.slider.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
        });

        this.slider.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const moveX = startX - e.clientX;
                if (moveX > 50) this.nextSlide();
                if (moveX < -50) this.prevSlide();
                isDragging = false;
            }
        });

        this.slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        this.slider.addEventListener('touchmove', (e) => {
            if (isDragging) {
                const moveX = startX - e.touches[0].clientX;
                if (moveX > 50) this.nextSlide();
                if (moveX < -50) this.prevSlide();
                isDragging = false;
            }
        });
    }
}

// Ініціалізація слайдера
const sliderElement = document.querySelector('.slider-container');
const slider = new Slider(sliderElement, { intervalTime: 3000 });