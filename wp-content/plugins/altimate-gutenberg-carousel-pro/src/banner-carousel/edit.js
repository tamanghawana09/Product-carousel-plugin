import { __ } from "@wordpress/i18n";
import { InspectorControls } from "@wordpress/block-editor"
import { PanelBody, TabPanel } from "@wordpress/components";
import ContentPanel from "./ContentPanel";
import './editor.scss';

export default function Edit({ attributes, setAttributes }){
    const {
        slides,
        autoplay,
        autoplaySpeed,
        showDots,
        showArrows,
        infinite,
        slidesToShow,
        slidesToScroll,
        height,
        padding,
        margin,
        borderRadius,
        backgroundColor,
        textColor,
        buttonColor,
        buttonTextColor,
        arrowColor,
        dotColor,
        overlayOpacity,
        contentAlignment,
        animation,
        shadow
    } = attributes;

    const [currentSlide, setCurrentSlide] = useState(0);
    const [isInitialized, setIsInitialized] = useState(false);
    const [swiperLoaded, setSwiperLoaded] = useState(false);
    const swiperRef = useRef(null);
    const swiperInstance = useRef(null);
    const initializationRef = useRef(false);

    // Check if Swiper is already loaded
    // useEffect(() => {
    //     if (window.Swiper) {
    //         setSwiperLoaded(true);
    //     }
    // }, []);

    // Load Swiper assets only once
    useEffect(() => {
        if (swiperInstance.current && isInitialized){
            const timer = setTimeout(() => {
                try{
                    const swiper = swiperInstance.current;
                    swiper.update();
                    swiper.updateSlides();
                    swiper.updateProgress();
                    swiper.updateSlidesClasses();

                    if(currentSlide >= slides.length && slides.length > 0){
                        setCurrentSlide(slides.length - 1);
                        swiper.slideTo(slides.length - 1);
                    }

                    console.log('Swiper updayed after the slide change');
                } catch ( error ){
                    console.error('Error updating Swiper after slides change: ', error);
                }
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [slides.length, isInitialized]);

    // Initialize Swiper instance
    const initializeSwiper = useCallback(() => {
        if (!swiperRef.current || !window.Swiper || swiperInstance.current) {
            return;
        }

        try {
            console.log('Initializing Swiper...');
            
            swiperInstance.current = new window.Swiper(swiperRef.current, {
                slidesPerView: 1,
                spaceBetween: 0,
                loop: infinite && slides.length > 1,
                allowTouchMove: true,
                grabCursor: true,
                watchSlidesProgress: true,
                watchSlidesVisibility: true,
                
                autoplay: autoplay && slides.length > 1 ? {
                    delay: autoplaySpeed,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                } : false,
                
                pagination: showDots && slides.length > 1 ? {
                    el: '.swiper-pagination',
                    clickable: true,
                    dynamicBullets: true,
                } : false,
                
                navigation: showArrows && slides.length > 1 ? {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                } : false,
                
                effect: animation === 'fade' ? 'fade' : 'slide',
                fadeEffect: {
                    crossFade: true
                },
                
                on: {
                    init: function() {
                        setIsInitialized(true);
                        console.log('Swiper initialized successfully');
                    },
                    slideChange: function() {
                        const realIndex = this.realIndex || this.activeIndex;
                        setCurrentSlide(realIndex);
                    },
                    destroy: function() {
                        setIsInitialized(false);
                        console.log('Swiper destroyed');
                    }
                },
            });

        } catch (error) {
            console.error('Error initializing Swiper:', error);
        }
    }, [infinite, autoplay, autoplaySpeed, showDots, showArrows, animation, slides.length]);

    // Initialize Swiper when everything is ready
    useEffect(() => {
        if (swiperLoaded && swiperRef.current && !swiperInstance.current) {
            // Small delay to ensure DOM is ready
            const timer = setTimeout(() => {
                initializeSwiper();
            }, 100);
            
            return () => clearTimeout(timer);
        }
    }, [swiperLoaded, initializeSwiper]);

    // Update Swiper configuration when settings change
    useEffect(() => {
        if (!swiperInstance.current || !isInitialized) return;

        try {
            const swiper = swiperInstance.current;
            
            // Update autoplay
            if (autoplay && slides.length > 1) {
                if (!swiper.autoplay.running) {
                    swiper.autoplay.start();
                }
                // Update delay if needed
                swiper.params.autoplay.delay = autoplaySpeed;
            } else {
                if (swiper.autoplay.running) {
                    swiper.autoplay.stop();
                }
            }

            // Update loop
            swiper.params.loop = infinite && slides.length > 1;
            
            // Update navigation and pagination
            swiper.params.navigation = showArrows && slides.length > 1;
            swiper.params.pagination = showDots && slides.length > 1;
            
            // Update effect
            if (swiper.params.effect !== animation) {
                swiper.params.effect = animation;
                swiper.changeEffect(animation);
            }

            // Update swiper
            swiper.update();
            
        } catch (error) {
            console.error('Error updating Swiper:', error);
        }
    }, [autoplay, autoplaySpeed, showDots, showArrows, infinite, animation, slides.length, isInitialized]);

    // Handle slide navigation from editor
    const goToSlide = useCallback((index) => {
        setCurrentSlide(index);
        if (swiperInstance.current && isInitialized) {
            try {
                swiperInstance.current.slideTo(index);
            } catch (error) {
                console.error('Error navigating to slide:', error);
            }
        }
    }, [isInitialized]);

    useEffect(() => {
        return () => {
            if (swiperInstance.current) {
                try {
                    swiperInstance.current.destroy(true, true);
                    swiperInstance.current = null;
                } catch (error) {
                    console.error('Error destroying Swiper:', error);
                }
            }
        };
    }, []); 

    const addSlide = () => {
        const newSlide = {
            id: Date.now(),
            image: '',
            title: `Slide ${slides.length + 1}`,
            content: 'Your slide content here',
            buttonText: 'Learn More',
            buttonUrl: '#'
        };
        const updatedSlides = [...slides, newSlide];
        setAttributes({ slides: updatedSlides });

        setTimeout(() => {
            const newIndex = updatedSlides.length - 1;
            setCurrentSlide(newIndex);
            if(swiperInstance.current && isInitialized){
                try{
                    swiperInstance.current.slideTo(newIndex);
                    swiperInstance.current.update();
                } catch (error){
                    console.error('Error navigating to new slide: ', error);
                }
            }
        }, 200);
    };

    const removeSlide = (index) => {
        if (slides.length > 1) {
            const newSlides = slides.filter((_,i) => i !== index);
            setAttributes({ slides: newSlides });
            
            if(currentSlide >= newSlides.length){
                const newCurrentSlide = Math.max(0, newSlides.length - 1);
                setCurrentSlide(newCurrentSlide);

                setTimeout(() => {
                    if( swiperInstance.current && isInitialized ){
                        try{
                            swiperInstance.current.slideTo(newCurrentSlide);
                        } catch (error){
                            console.error('Error navigating after slide removal: ', error);
                        }
                    }
                }, 200);
            } else if (currentSlide === index && currentSlide > 0){
                const newCurrentSlide = currentSlide - 1;
                setCurrentSlide(newCurrentSlide);

                setTimeout(() => {
                    if (swiperInstance.current && isInitialized){
                        try{
                            swiperInstance.current.slideTo(newCurrentSlide);
                        } catch( error ){
                            console.error('Error navigating after slide removal: ', error);
                        }
                    }
                })
            }
        }
    };

    const updateSlide = (index, field, value) => {
        const newSlides = [...slides];
        newSlides[index][field] = value;
        setAttributes({ slides: newSlides });
    };

    const sliderStyles = {
        height: height,
        padding: `${padding.top} ${padding.right} ${padding.bottom} ${padding.left}`,
        margin: `${margin.top} ${margin.right} ${margin.bottom} ${margin.left}`,
        borderRadius: borderRadius,
        backgroundColor: backgroundColor,
        color: textColor,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: shadow.enabled 
            ? `${shadow.horizontal} ${shadow.vertical} ${shadow.blur} ${shadow.spread} ${shadow.color}`
            : 'none'
    };

    const colors = [
        { name: 'Black', color: '#000000' },
        { name: 'White', color: '#ffffff' },
        { name: 'Blue', color: '#007cba' },
        { name: 'Red', color: '#cc1818' },
        { name: 'Green', color: '#46b450' },
        { name: 'Yellow', color: '#ffb900' },
        { name: 'Orange', color: '#f56e28' },
        { name: 'Purple', color: '#826eb4' }
    ];
    return(
        <>
            <InspectorControls>
                <TabPanel
                    className="altimate-banner-slider-setings-tab"
                    activeClass="active-tab"
                    tabs={[
                        {
							name: "content",
							title: __("Content", "altimate-gutenberg-carousel-pro"),
							className: "altimate-gutenberg-carousel-tab-content",
						},
						{
							name: "style",
							title: __("Style", "altimate-gutenberg-carousel-pro"),
							className: "altimate-gutenberg-carousel-tab-content",
						},
						{
							name: "advanced",
							title: __("Advanced", "altimate-gutenberg-carousel-pro"),
							className: "altimate-gutenberg-carousel-tab-content",
						},
                    ]}
                >
                    {(tab) => (
                        <>
                            {tab.name === "content" && (
                                <>
                                    <ContentPanel />
                                </>
                            )}
                        </>
                    )}

                </TabPanel>
                <PanelBody title={__('Content','altimate-gutenberg-carousel-pro')} initialOpen={true}>
                    <ContentPanel
                        attributes={attributes}
                        setAttributes={setAttributes} 
                    />
                </PanelBody>
            </InspectorControls>
            <div className="altimate-carousel-preview">
                <h3>{__('Slider Preview (Coming Soon)', 'altimate-gutenberg-carousel-pro')}</h3>
            </div>
        </>
    );
}