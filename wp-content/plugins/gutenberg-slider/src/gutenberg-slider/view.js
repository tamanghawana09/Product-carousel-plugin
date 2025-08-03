/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

document.addEventListener('DOMContentLoaded', function() {
    // Load Swiper CSS and JS if not already loaded
    const loadSwiper = () => {
        return new Promise((resolve, reject) => {
            // Load Swiper CSS
            if (!document.querySelector('link[href*="swiper-bundle.min.css"]')) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = 'https://cdnjs.cloudflare.com/ajax/libs/Swiper/8.4.7/swiper-bundle.min.css';
                document.head.appendChild(link);
            }

            // Load Swiper JS
            if (!window.Swiper) {
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Swiper/8.4.7/swiper-bundle.min.js';
                script.onload = () => resolve();
                script.onerror = () => reject(new Error('Failed to load Swiper JS'));
                document.head.appendChild(script);
            } else {
                resolve();
            }
        });
    };

    // Initialize all sliders on the page
    const initializeSliders = () => {
        const sliders = document.querySelectorAll('.gutenberg-slider-container');
        
        sliders.forEach(sliderContainer => {
            const swiperElement = sliderContainer.querySelector('.swiper');
            const config = JSON.parse(sliderContainer.dataset.sliderConfig || '{}');
            const slides = sliderContainer.querySelectorAll('.swiper-slide');
            
            if (swiperElement && window.Swiper) {
                // Configure Swiper options
                const swiperOptions = {
                    slidesPerView: config.slidesToShow || 1,
                    slidesPerGroup: config.slidesToScroll || 1,
                    spaceBetween: config.spaceBetween || 0,
                    loop: config.infinite || false,
                    speed: config.speed || 600,
                    
                    // Autoplay configuration
                    autoplay: config.autoplay ? {
                        delay: config.autoplaySpeed || 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    } : false,

                    // Navigation arrows
                    navigation: config.showArrows && slides.length > 1 ? {
                        nextEl: sliderContainer.querySelector('.swiper-button-next'),
                        prevEl: sliderContainer.querySelector('.swiper-button-prev'),
                    } : false,

                    // Pagination dots
                    pagination: config.showDots && slides.length > 1 ? {
                        el: sliderContainer.querySelector('.swiper-pagination'),
                        clickable: true,
                        gutenbergBullets: true,
                    } : false,

                    // Responsive breakpoints
                    breakpoints: config.responsive ? config.responsive : {
                        320: {
                            slidesPerView: 1,
                            spaceBetween: 10
                        },
                        768: {
                            slidesPerView: config.slidesToShow || 2,
                            spaceBetween: 20
                        },
                        1024: {
                            slidesPerView: config.slidesToShow || 3,
                            spaceBetween: 30
                        }
                    },

                    // Keyboard navigation
                    keyboard: {
                        enabled: true,
                        onlyInViewport: true,
                    },

                    // Mouse wheel control
                    mousewheel: config.mousewheel || false,

                    // Touch/swipe settings
                    touchRatio: 1,
                    touchAngle: 45,
                    grabCursor: true,

                    // Accessibility
                    a11y: {
                        enabled: true,
                        prevSlideMessage: 'Previous slide',
                        nextSlideMessage: 'Next slide',
                        firstSlideMessage: 'This is the first slide',
                        lastSlideMessage: 'This is the last slide',
                    },

                    // Event callbacks
                    on: {
                        init: function() {
                            // Add initialized class
                            sliderContainer.classList.add('swiper-initialized');
                            
                            // Trigger custom event
                            const event = new CustomEvent('swiperInitialized', {
                                detail: { swiper: this, container: sliderContainer }
                            });
                            document.dispatchEvent(event);
                        },
                        
                        slideChange: function() {
                            // Update active slide indicator
                            const activeIndex = this.activeIndex;
                            const event = new CustomEvent('swiperSlideChange', {
                                detail: { swiper: this, activeIndex, container: sliderContainer }
                            });
                            document.dispatchEvent(event);
                        },

                        resize: function() {
                            // Handle responsive updates
                            this.update();
                        }
                    }
                };

                // Initialize Swiper instance
                try {
                    const swiperInstance = new Swiper(swiperElement, swiperOptions);
                    
                    // Store instance reference
                    sliderContainer.swiperInstance = swiperInstance;
                    
                    // Add error handling
                    swiperInstance.on('error', function(error) {
                        console.error('Swiper error:', error);
                    });

                } catch (error) {
                    console.error('Failed to initialize Swiper:', error);
                }
            }
        });
    };

    // Utility function to destroy all sliders
    const destroySliders = () => {
        const sliders = document.querySelectorAll('.gutenberg-slider-container');
        sliders.forEach(sliderContainer => {
            if (sliderContainer.swiperInstance) {
                sliderContainer.swiperInstance.destroy(true, true);
                sliderContainer.swiperInstance = null;
                sliderContainer.classList.remove('swiper-initialized');
            }
        });
    };

    // Utility function to refresh/reinitialize sliders
    const refreshSliders = () => {
        destroySliders();
        initializeSliders();
    };

    // Load Swiper and initialize sliders
    loadSwiper()
        .then(() => {
            initializeSliders();
            console.log('Swiper sliders initialized successfully');
        })
        .catch(error => {
            console.error('Failed to load Swiper:', error);
        });

    // Handle gutenberg content updates
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'childList') {
                const addedNodes = Array.from(mutation.addedNodes);
                const hasSliderContent = addedNodes.some(node => 
                    node.nodeType === Node.ELEMENT_NODE && 
                    (node.classList?.contains('gutenberg-slider-container') || 
                     node.querySelector?.('.gutenberg-slider-container'))
                );
                
                if (hasSliderContent) {
                    // Reinitialize sliders when new content is added
                    setTimeout(initializeSliders, 100);
                }
            }
        });
    });

    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Expose utilities globally
    window.SwiperUtils = {
        refresh: refreshSliders,
        destroy: destroySliders,
        initialize: initializeSliders
    };

    // Handle page visibility changes (pause/resume autoplay)
    document.addEventListener('visibilitychange', () => {
        const sliders = document.querySelectorAll('.gutenberg-slider-container');
        sliders.forEach(container => {
            if (container.swiperInstance && container.swiperInstance.autoplay) {
                if (document.hidden) {
                    container.swiperInstance.autoplay.stop();
                } else {
                    container.swiperInstance.autoplay.start();
                }
            }
        });
    });

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        destroySliders();
        observer.disconnect();
    });
});
