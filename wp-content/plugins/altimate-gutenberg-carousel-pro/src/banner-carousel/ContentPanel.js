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

export default function ContentPanel({ attributes, setAttributes }){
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

    <PanelBody title={__('Slides Management', 'altimate-gutenberg-carousel-pro')} initialOpen={true}>
        <div className='slides-manager'>
            {slides.map((slide,index) => {
                <div key={slide.id} className='slide-item' style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px'}}>
                    <h4>{__('Slide','altimate-gutenberg-carousel-pro')} {index + 1}</h4>
                    <div style={{ display: 'flex', gap:'10px'}}>
                        <Button
                            isSecondary
                            isSmall
                            onClick={() => goToSlide(index)}
                        >

                        </Button>
                    </div>

                </div>
            })}
            
        </div>

    </PanelBody>
}
