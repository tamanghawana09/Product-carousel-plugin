/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

import {
    InspectorControls,
    MediaUpload,
    MediaUploadCheck,
    RichText,
    URLInput,
    ColorPalette
} from '@wordpress/block-editor';
    import {
        PanelBody,
        PanelRow,
        ToggleControl,
        RangeControl,
        SelectControl,
        Button,
        TextControl,
        TabPanel,
        __experimentalBoxControl as BoxControl,
        __experimentalBorderBoxControl as BorderBoxControl
    } from '@wordpress/components';
import { useState, useEffect, useRef, useCallback } from '@wordpress/element';


export default function Edit({ attributes, setAttributes }) {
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

    return (
        <>
            <InspectorControls>
                <TabPanel
                    className="slider-settings-tabs"
                    activeClass="active-tab"
                    tabs={[
                        {
                            name: 'content',
                            title: __('Content', 'gutenberg-slider'),
                            className: 'tab-content'
                        },
                        {
                            name: 'style',
                            title: __('Style', 'gutenberg-slider'),
                            className: 'tab-style'
                        },
                        {
                            name: 'advanced',
                            title: __('Advanced', 'gutenberg-slider'),
                            className: 'tab-advanced'
                        }
                    ]}
                >
                    {(tab) => (
                        <>
                            {tab.name === 'content' && (
                                <>
                                <PanelBody title={__('Slides Management', 'gutenberg-slider')} initialOpen={true}>
                                        <div className="slides-manager">
                                            {slides.map((slide, index) => (
                                                <div key={slide.id} className="slide-item" style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                                    <h4>{__('Slide', 'gutenberg-slider')} {index + 1}</h4>
                                                    <div style={{ display: 'flex', gap: '10px' }}>
                                                        <Button
                                                            isSecondary
                                                            isSmall
                                                            onClick={() => goToSlide(index)}
                                                            className={currentSlide === index ? 'is-active' : ''}
                                                        >
                                                            {__('Edit', 'gutenberg-slider')}
                                                        </Button>
                                                        {slides.length > 1 && (
                                                            <Button
                                                                isDestructive
                                                                isSmall
                                                                onClick={() => removeSlide(index)}
                                                            >
                                                                {__('Remove', 'gutenberg-slider')}
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                            <Button isPrimary onClick={addSlide} style={{ marginTop: '10px' }}>
                                                {__('Add Slide', 'gutenberg-slider')}
                                            </Button>
                                        </div>
                                    </PanelBody>
                                    <PanelBody title={__('Slider Settings', 'gutenberg-slider')} initialOpen={true}>
                                        <ToggleControl
                                            label={__('Autoplay', 'gutenberg-slider')}
                                            checked={autoplay}
                                            onChange={(value) => setAttributes({ autoplay: value })}
                                        />
                                        {autoplay && (
                                            <RangeControl
                                                label={__('Autoplay Speed (ms)', 'gutenberg-slider')}
                                                value={autoplaySpeed}
                                                onChange={(value) => setAttributes({ autoplaySpeed: value })}
                                                min={1000}
                                                max={10000}
                                                step={500}
                                            />
                                        )}
                                        <ToggleControl
                                            label={__('Show Dots', 'gutenberg-slider')}
                                            checked={showDots}
                                            onChange={(value) => setAttributes({ showDots: value })}
                                        />
                                        <ToggleControl
                                            label={__('Show Arrows', 'gutenberg-slider')}
                                            checked={showArrows}
                                            onChange={(value) => setAttributes({ showArrows: value })}
                                        />
                                        <ToggleControl
                                            label={__('Infinite Loop', 'gutenberg-slider')}
                                            checked={infinite}
                                            onChange={(value) => setAttributes({ infinite: value })}
                                        />
                                        <SelectControl
                                            label={__('Effect', 'gutenberg-slider')}
                                            value={animation}
                                            options={[
                                                { label: 'Slide', value: 'slide' },
                                                { label: 'Fade', value: 'fade' },
                                                { label: 'Cube', value: 'cube' },
                                                { label: 'Flip', value: 'flip' },
                                                { label: 'Coverflow', value: 'coverflow' }
                                            ]}
                                            onChange={(value) => setAttributes({ animation: value })}
                                        />
                                        <RangeControl
                                            label={__('Slides to Show', 'gutenberg-slider')}
                                            value={slidesToShow}
                                            onChange={(value) => setAttributes({ slidesToShow: value })}
                                            min={1}
                                            max={5}
                                        />
                                        <RangeControl
                                            label={__('Slides to Scroll', 'gutenberg-slider')}
                                            value={slidesToScroll}
                                            onChange={(value) => setAttributes({ slidesToScroll: value })}
                                            min={1}
                                            max={3}
                                        />
                                    </PanelBody>

                                    
                                </>
                            )}

                            {tab.name === 'style' && (
                                <>
                                    <PanelBody title={__('Layout', 'gutenberg-slider')} initialOpen={true}>
                                        <TextControl
                                            label={__('Height', 'gutenberg-slider')}
                                            value={height}
                                            onChange={(value) => setAttributes({ height: value })}
                                            placeholder="400px"
                                        />
                                        <SelectControl
                                            label={__('Content Alignment', 'gutenberg-slider')}
                                            value={contentAlignment}
                                            options={[
                                                { label: 'Top', value: 'top' },
                                                { label: 'Center', value: 'center' },
                                                { label: 'Bottom', value: 'bottom' }
                                            ]}
                                            onChange={(value) => setAttributes({ contentAlignment: value })}
                                        />
                                    </PanelBody>

                                    <PanelBody title={__('Colors', 'gutenberg-slider')} initialOpen={false}>
                                        <PanelRow>
                                            <label>{__('Background Color', 'gutenberg-slider')}</label>
                                        </PanelRow>
                                        <ColorPalette
                                            colors={colors}
                                            value={backgroundColor}
                                            onChange={(value) => setAttributes({ backgroundColor: value || '#ffffff' })}
                                        />
                                        
                                        <PanelRow>
                                            <label>{__('Text Color', 'gutenberg-slider')}</label>
                                        </PanelRow>
                                        <ColorPalette
                                            colors={colors}
                                            value={textColor}
                                            onChange={(value) => setAttributes({ textColor: value || '#333333' })}
                                        />

                                        <PanelRow>
                                            <label>{__('Button Color', 'gutenberg-slider')}</label>
                                        </PanelRow>
                                        <ColorPalette
                                            colors={colors}
                                            value={buttonColor}
                                            onChange={(value) => setAttributes({ buttonColor: value || '#007cba' })}
                                        />

                                        <PanelRow>
                                            <label>{__('Arrow Color', 'gutenberg-slider')}</label>
                                        </PanelRow>
                                        <ColorPalette
                                            colors={colors}
                                            value={arrowColor}
                                            onChange={(value) => setAttributes({ arrowColor: value || '#007cba' })}
                                        />
                                    </PanelBody>

                                    <PanelBody title={__('Border & Shadow', 'gutenberg-slider')} initialOpen={false}>
                                        <TextControl
                                            label={__('Border Radius', 'gutenberg-slider')}
                                            value={borderRadius}
                                            onChange={(value) => setAttributes({ borderRadius: value })}
                                            placeholder="8px"
                                        />
                                        
                                        <ToggleControl
                                            label={__('Enable Shadow', 'gutenberg-slider')}
                                            checked={shadow?.enabled}
                                            onChange={(value) => setAttributes({ 
                                                shadow: { ...shadow, enabled: value }
                                            })}
                                        />
                                        
                                        {shadow?.enabled && (
                                            <>
                                                <TextControl
                                                    label={__('Shadow Color', 'gutenberg-slider')}
                                                    value={shadow.color}
                                                    onChange={(value) => setAttributes({ 
                                                        shadow: { ...shadow, color: value }
                                                    })}
                                                />
                                                <RangeControl
                                                    label={__('Blur', 'gutenberg-slider')}
                                                    value={parseInt(shadow.blur) || 0}
                                                    onChange={(value) => setAttributes({ 
                                                        shadow: { ...shadow, blur: `${value}px` }
                                                    })}
                                                    min={0}
                                                    max={50}
                                                />
                                            </>
                                        )}
                                    </PanelBody>
                                </>
                            )}

                            {tab.name === 'advanced' && (
                                <>
                                    <PanelBody title={__('Spacing', 'gutenberg-slider')} initialOpen={true}>
                                        <BoxControl
                                            label={__('Padding', 'gutenberg-slider')}
                                            values={padding}
                                            onChange={(value) => setAttributes({ padding: value })}
                                        />
                                        <BoxControl
                                            label={__('Margin', 'gutenberg-slider')}
                                            values={margin}
                                            onChange={(value) => setAttributes({ margin: value })}
                                        />
                                    </PanelBody>

                                    <PanelBody title={__('Effects', 'gutenberg-slider')} initialOpen={false}>
                                        <RangeControl
                                            label={__('Overlay Opacity', 'gutenberg-slider')}
                                            value={overlayOpacity}
                                            onChange={(value) => setAttributes({ overlayOpacity: value })}
                                            min={0}
                                            max={1}
                                            step={0.1}
                                        />
                                    </PanelBody>
                                </>
                            )}
                        </>
                    )}
                </TabPanel>
            </InspectorControls>

            <div {...useBlockProps()}>
                
                
                <div className="gutenberg-slider-container" style={sliderStyles}>
                    <div className="swiper" ref={swiperRef}>
                        <div className="swiper-wrapper">
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id}
                                    className="swiper-slide"
                                    style={{
                                        backgroundImage: slide.image ? `url(${slide.image})` : 'none',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        display: 'flex',
                                        alignItems: contentAlignment === 'top' ? 'flex-start' : 
                                                  contentAlignment === 'bottom' ? 'flex-end' : 'center',
                                        justifyContent: 'center',
                                        textAlign: 'center',
                                        position: 'relative',
                                       
                                    }}
                                >
                                    {slide.image && (
                                        <div 
                                            className="slide-overlay" 
                                            style={{ 
                                                backgroundColor: `rgba(0,0,0,${overlayOpacity || 0})`,
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0
                                            }}
                                        />
                                    )}
                                    
                                    <div className="slide-content" style={{ position: 'relative', zIndex: 2, padding: '20px', width: '100%' }}>
                                        {index === currentSlide && (
                                            <>
                                                <MediaUploadCheck>
                                                    <MediaUpload
                                                        onSelect={(media) => updateSlide(index, 'image', media.url)}
                                                        allowedTypes={['image']}
                                                        value={slide.image}
                                                        render={({ open }) => (
                                                            <Button
                                                                onClick={open}
                                                                isSecondary
                                                                style={{ marginBottom: '10px' }}
                                                            >
                                                                {slide.image ? __('Change Image', 'gutenberg-slider') : __('Add Image', 'gutenberg-slider')}
                                                            </Button>
                                                        )}
                                                    />
                                                </MediaUploadCheck>

                                                <RichText
                                                    tagName="h2"
                                                    placeholder={__('Slide Title', 'gutenberg-slider')}
                                                    value={slide.title}
                                                    onChange={(value) => updateSlide(index, 'title', value)}
                                                    style={{ color: textColor, marginBottom: '10px' }}
                                                />

                                                <RichText
                                                    tagName="p"
                                                    placeholder={__('Slide Content', 'gutenberg-slider')}
                                                    value={slide.content}
                                                    onChange={(value) => updateSlide(index, 'content', value)}
                                                    style={{ color: textColor, marginBottom: '15px' }}
                                                />

                                                <div className="button-controls" style={{ marginBottom: '10px' }}>
                                                    <TextControl
                                                        placeholder={__('Button Text', 'gutenberg-slider')}
                                                        value={slide.buttonText}
                                                        onChange={(value) => updateSlide(index, 'buttonText', value)}
                                                    />
                                                </div>

                                                <URLInput
                                                    value={slide.buttonUrl}
                                                    onChange={(value) => updateSlide(index, 'buttonUrl', value)}
                                                    placeholder={__('Button URL', 'gutenberg-slider')}
                                                />

                                                {slide.buttonText && (
                                                    <div
                                                        className="slide-button"
                                                        style={{
                                                            display: 'inline-block',
                                                            padding: '10px 20px',
                                                            backgroundColor: buttonColor,
                                                            color: buttonTextColor,
                                                            textDecoration: 'none',
                                                            borderRadius: '4px',
                                                            marginTop: '15px'
                                                        }}
                                                    >
                                                        {slide.buttonText}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                        
                                        {/* Show content preview for non-active slides */}
                                        {index !== currentSlide && (
                                            <>
                                                {slide.title && (
                                                    <h2 style={{ color: textColor, marginBottom: '10px' }}>
                                                        {slide.title.replace(/<[^>]*>/g, '')}
                                                    </h2>
                                                )}
                                                {slide.content && (
                                                    <p style={{ color: textColor, marginBottom: '15px' }}>
                                                        {slide.content.replace(/<[^>]*>/g, '')}
                                                    </p>
                                                )}
                                                {slide.buttonText && (
                                                    <div
                                                        className="slide-button"
                                                        style={{
                                                            display: 'inline-block',
                                                            padding: '10px 20px',
                                                            backgroundColor: buttonColor,
                                                            color: buttonTextColor,
                                                            textDecoration: 'none',
                                                            borderRadius: '4px',
                                                            marginTop: '15px'
                                                        }}
                                                    >
                                                        {slide.buttonText}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Swiper Navigation */}
                        {showArrows && slides.length > 1 && swiperLoaded && (
                            <>
                                <div 
                                    className="swiper-button-prev"
                                    style={{
                                        color: arrowColor,
                                        '--swiper-navigation-color': arrowColor,
                                        '--swiper-navigation-size': '20px'
                                    }}
                                ></div>
                                <div 
                                    className="swiper-button-next"
                                    style={{
                                        color: arrowColor,
                                        '--swiper-navigation-color': arrowColor,
                                        '--swiper-navigation-size': '20px'
                                    }}
                                ></div>
                            </>
                        )}

                        {/* Swiper Pagination */}
                        {showDots && slides.length > 1 && swiperLoaded && (
                            <div 
                                className="swiper-pagination"
                                style={{
                                    '--swiper-pagination-color': dotColor,
                                    '--swiper-pagination-bullet-inactive-opacity': '0.5'
                                }}
                            ></div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}