/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/banner-carousel/ContentPanel.js":
/*!*********************************************!*\
  !*** ./src/banner-carousel/ContentPanel.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ContentPanel)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


function ContentPanel({
  attributes,
  setAttributes
}) {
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
  /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.PanelBody, {
    title: __('Slides Management', 'altimate-gutenberg-carousel-pro'),
    initialOpen: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
      className: "slides-manager",
      children: slides.map((slide, index) => {
        /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("div", {
          className: "slide-item",
          style: {
            marginBottom: '10px',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)("h4", {
            children: [__('Slide', 'altimate-gutenberg-carousel-pro'), " ", index + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
            style: {
              display: 'flex',
              gap: '10px'
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
              isSecondary: true,
              isSmall: true,
              onClick: () => goToSlide(index)
            })
          })]
        }, slide.id);
      })
    })
  });
}

/***/ }),

/***/ "./src/banner-carousel/block.json":
/*!****************************************!*\
  !*** ./src/banner-carousel/block.json ***!
  \****************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"create-block/altimate-banner-carousel-pro","version":"1.0.0","title":"Altimate Banner Carousel Pro","category":"altimate","icon":"slides","description":"A highly customizable & responsive plugin for gutenberg.","example":{},"supports":{"html":false,"align":["wide","full"]},"attributes":{"slides":{"type":"array","default":[{"id":1,"image":"","title":"SLIDER TITLE","content":"Slider CONTENT","buttonOneText":"BUTTON ONE","buttonOneUrl":"#","buttonTwoText":"BUTTON TWO","buttonTwoUrl":"#"}]},"skins":{"type":"string","default":"default"},"autoplay":{"type":"boolean","default":true},"autoplaySpeed":{"type":"number","default":3000},"showDots":{"type":"number","default":true},"showArrows":{"type":"boolean","default":true},"infinite":{"type":"boolean","default":true},"slidesToShow":{"type":"number","default":1},"slidesToScroll":{"type":"number","default":1},"padding":{"type":"object","default":{"top":"40px","right":"20px","bottom":"40px","left":"20px"}},"margin":{"type":"object","default":{"top":"0px","right":"0px","bottom":"0px","left":"0px"}},"horizontalAlignment":{"type":"string","default":"center"},"verticalAlignment":{"type":"string","default":"center"},"sliderHeight":{"type":"string","default":"400px"},"sliderWidth":{"type":"string","default":"100%"},"gap":{"type":"string","default":"0px"},"subtitleColor":{"type":"string","default":"#ffffff"},"subtitleTypography":{"type":"object","default":{"fontFamily":"inherit","fontSize":"16px","fontWeight":"400","textTransform":"none","fontStyle":"normal","textDecoration":"none","lineHeight":"1.5","letterSpacing":"0px","wordSpacing":"0px"}},"titleColor":{"type":"string","default":"#ffffff"},"titleTypography":{"type":"object","default":{"fontFamily":"inherit","fontSize":"48px","fontWeight":"700","textTransform":"uppercase","fontStyle":"normal","textDecoration":"none","lineHeight":"1.2","letterSpacing":"2px","wordSpacing":"0px"}},"contentColor":{"type":"string","default":"#ffffff"},"contentTypography":{"type":"object","default":{"fontFamily":"inherit","fontSize":"18px","fontWeight":"400","textTransform":"none","fontStyle":"normal","textDecoration":"none","lineHeight":"1.6","letterSpacing":"0px","wordSpacing":"0px"}},"primaryButtonColor":{"type":"string","default":"#333333"},"primaryButtonBackgroundColor":{"type":"string","default":"rgba(255,255,255,0.9)"},"primaryButtonIconBgColor":{"type":"string","default":"#333333"},"primaryButtonIconColor":{"type":"string","default":"#ffffff"},"primaryButtonTypography":{"type":"object","default":{"fontFamily":"inherit","fontSize":"14px","fontWeight":"600","textTransform":"none","fontStyle":"normal","textDecoration":"none","lineHeight":"1.4","letterSpacing":"0px","wordSpacing":"0px"}},"secondaryButtonColor":{"type":"string","default":"#ffffff"},"secondaryButtonBackgroundColor":{"type":"string","default":"rgba(0,0,0,0.8)"},"secondaryButtonIconBgColor":{"type":"string","default":"#4ECDC4"},"secondaryButtonIconColor":{"type":"string","default":"#ffffff"},"secondaryButtonTypography":{"type":"object","default":{"fontFamily":"inherit","fontSize":"14px","fontWeight":"600","textTransform":"none","fontStyle":"normal","textDecoration":"none","lineHeight":"1.4","letterSpacing":"0px","wordSpacing":"0px"}},"buttonBorderRadius":{"type":"string","default":"25px"},"buttonPadding":{"type":"object","default":{"top":"12px","right":"30px","bottom":"12px","left":"30px"}},"buttonIconPadding":{"type":"string","default":"10px"},"buttonIconBorderRadius":{"type":"string","default":"50%"},"navBackgroundColor":{"type":"string","default":"rgba(255,255,255,0.8)"},"navIconColor":{"type":"string","default":"#333333"},"navHoverBackgroundColor":{"type":"string","default":"rgba(255,255,255,1)"},"navHoverIconColor":{"type":"string","default":"#000000"},"dotBackgroundColor":{"type":"string","default":"#cccccc"},"dotActiveColor":{"type":"string","default":"#4ECDC4"},"dotHoverBackgroundColor":{"type":"string","default":"#999999"}},"textdomain":"altimate-gutenberg-carousel-pro","editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"file:./style-index.css","viewScript":"file:./view.js"}');

/***/ }),

/***/ "./src/banner-carousel/edit.js":
/*!*************************************!*\
  !*** ./src/banner-carousel/edit.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Edit)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _ContentPanel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ContentPanel */ "./src/banner-carousel/ContentPanel.js");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./editor.scss */ "./src/banner-carousel/editor.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);






function Edit({
  attributes,
  setAttributes
}) {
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
    if (swiperInstance.current && isInitialized) {
      const timer = setTimeout(() => {
        try {
          const swiper = swiperInstance.current;
          swiper.update();
          swiper.updateSlides();
          swiper.updateProgress();
          swiper.updateSlidesClasses();
          if (currentSlide >= slides.length && slides.length > 0) {
            setCurrentSlide(slides.length - 1);
            swiper.slideTo(slides.length - 1);
          }
          console.log('Swiper updayed after the slide change');
        } catch (error) {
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
          pauseOnMouseEnter: true
        } : false,
        pagination: showDots && slides.length > 1 ? {
          el: '.swiper-pagination',
          clickable: true,
          dynamicBullets: true
        } : false,
        navigation: showArrows && slides.length > 1 ? {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        } : false,
        effect: animation === 'fade' ? 'fade' : 'slide',
        fadeEffect: {
          crossFade: true
        },
        on: {
          init: function () {
            setIsInitialized(true);
            console.log('Swiper initialized successfully');
          },
          slideChange: function () {
            const realIndex = this.realIndex || this.activeIndex;
            setCurrentSlide(realIndex);
          },
          destroy: function () {
            setIsInitialized(false);
            console.log('Swiper destroyed');
          }
        }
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
  const goToSlide = useCallback(index => {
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
    setAttributes({
      slides: updatedSlides
    });
    setTimeout(() => {
      const newIndex = updatedSlides.length - 1;
      setCurrentSlide(newIndex);
      if (swiperInstance.current && isInitialized) {
        try {
          swiperInstance.current.slideTo(newIndex);
          swiperInstance.current.update();
        } catch (error) {
          console.error('Error navigating to new slide: ', error);
        }
      }
    }, 200);
  };
  const removeSlide = index => {
    if (slides.length > 1) {
      const newSlides = slides.filter((_, i) => i !== index);
      setAttributes({
        slides: newSlides
      });
      if (currentSlide >= newSlides.length) {
        const newCurrentSlide = Math.max(0, newSlides.length - 1);
        setCurrentSlide(newCurrentSlide);
        setTimeout(() => {
          if (swiperInstance.current && isInitialized) {
            try {
              swiperInstance.current.slideTo(newCurrentSlide);
            } catch (error) {
              console.error('Error navigating after slide removal: ', error);
            }
          }
        }, 200);
      } else if (currentSlide === index && currentSlide > 0) {
        const newCurrentSlide = currentSlide - 1;
        setCurrentSlide(newCurrentSlide);
        setTimeout(() => {
          if (swiperInstance.current && isInitialized) {
            try {
              swiperInstance.current.slideTo(newCurrentSlide);
            } catch (error) {
              console.error('Error navigating after slide removal: ', error);
            }
          }
        });
      }
    }
  };
  const updateSlide = (index, field, value) => {
    const newSlides = [...slides];
    newSlides[index][field] = value;
    setAttributes({
      slides: newSlides
    });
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
    boxShadow: shadow.enabled ? `${shadow.horizontal} ${shadow.vertical} ${shadow.blur} ${shadow.spread} ${shadow.color}` : 'none'
  };
  const colors = [{
    name: 'Black',
    color: '#000000'
  }, {
    name: 'White',
    color: '#ffffff'
  }, {
    name: 'Blue',
    color: '#007cba'
  }, {
    name: 'Red',
    color: '#cc1818'
  }, {
    name: 'Green',
    color: '#46b450'
  }, {
    name: 'Yellow',
    color: '#ffb900'
  }, {
    name: 'Orange',
    color: '#f56e28'
  }, {
    name: 'Purple',
    color: '#826eb4'
  }];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.InspectorControls, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TabPanel, {
        className: "altimate-banner-slider-setings-tab",
        activeClass: "active-tab",
        tabs: [{
          name: "content",
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Content", "altimate-gutenberg-carousel-pro"),
          className: "altimate-gutenberg-carousel-tab-content"
        }, {
          name: "style",
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Style", "altimate-gutenberg-carousel-pro"),
          className: "altimate-gutenberg-carousel-tab-content"
        }, {
          name: "advanced",
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Advanced", "altimate-gutenberg-carousel-pro"),
          className: "altimate-gutenberg-carousel-tab-content"
        }],
        children: tab => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
          children: tab.name === "content" && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ContentPanel__WEBPACK_IMPORTED_MODULE_3__["default"], {})
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Content', 'altimate-gutenberg-carousel-pro'),
        initialOpen: true,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ContentPanel__WEBPACK_IMPORTED_MODULE_3__["default"], {
          attributes: attributes,
          setAttributes: setAttributes
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "altimate-carousel-preview",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Slider Preview (Coming Soon)', 'altimate-gutenberg-carousel-pro')
      })
    })]
  });
}

/***/ }),

/***/ "./src/banner-carousel/editor.scss":
/*!*****************************************!*\
  !*** ./src/banner-carousel/editor.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/banner-carousel/save.js":
/*!*************************************!*\
  !*** ./src/banner-carousel/save.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ save)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */


/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */

function save() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("p", {
    ..._wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.useBlockProps.save(),
    children: 'Altimate Gutenberg Carousel Pro – hello from the saved content!'
  });
}

/***/ }),

/***/ "./src/init-category.js":
/*!******************************!*\
  !*** ./src/init-category.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);


wp.domReady(() => {
  wp.blocks.setCategories([...wp.blocks.getCategories().filter(({
    slug
  }) => slug !== 'altimate'), {
    slug: 'altimate',
    title: 'Altimate Gutenberg Carousel Blocks'
  }]);
});

/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/***/ ((module) => {

module.exports = window["wp"]["blockEditor"];

/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/***/ ((module) => {

module.exports = window["wp"]["blocks"];

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ ((module) => {

module.exports = window["wp"]["components"];

/***/ }),

/***/ "@wordpress/hooks":
/*!*******************************!*\
  !*** external ["wp","hooks"] ***!
  \*******************************/
/***/ ((module) => {

module.exports = window["wp"]["hooks"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "react/jsx-runtime":
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
/***/ ((module) => {

module.exports = window["ReactJSXRuntime"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**************************************!*\
  !*** ./src/banner-carousel/index.js ***!
  \**************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editor.scss */ "./src/banner-carousel/editor.scss");
/* harmony import */ var _edit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./edit */ "./src/banner-carousel/edit.js");
/* harmony import */ var _save__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./save */ "./src/banner-carousel/save.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./block.json */ "./src/banner-carousel/block.json");
/* harmony import */ var _init_category_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../init-category.js */ "./src/init-category.js");
/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */


/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * All files containing `style` keyword are bundled together. The code used
 * gets applied both to the front of your site and to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */


/**
 * Internal dependencies
 */





/**
 * Every block starts by registering a new block type definition.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_4__.name, {
  /**
   * @see ./edit.js
   */
  edit: _edit__WEBPACK_IMPORTED_MODULE_2__["default"],
  /**
   * @see ./save.js
   */
  save: _save__WEBPACK_IMPORTED_MODULE_3__["default"]
});
})();

/******/ })()
;
//# sourceMappingURL=index.js.map