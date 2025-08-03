<?php
// This file is generated. Do not modify it manually.
return array(
	'altimate-gutenberg-carousel-pro' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-gutenberg-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Gutenberg Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'banner-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-banner-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Banner Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'SLIDER TITLE',
						'content' => 'Slider CONTENT',
						'buttonOneText' => 'BUTTON ONE',
						'buttonOneUrl' => '#',
						'buttonTwoText' => 'BUTTON TWO',
						'buttonTwoUrl' => '#'
					)
				)
			),
			'skins' => array(
				'type' => 'string',
				'default' => 'default'
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '40px',
					'right' => '20px',
					'bottom' => '40px',
					'left' => '20px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'horizontalAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'verticalAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'sliderHeight' => array(
				'type' => 'string',
				'default' => '400px'
			),
			'sliderWidth' => array(
				'type' => 'string',
				'default' => '100%'
			),
			'gap' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'subtitleColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'subtitleTypography' => array(
				'type' => 'object',
				'default' => array(
					'fontFamily' => 'inherit',
					'fontSize' => '16px',
					'fontWeight' => '400',
					'textTransform' => 'none',
					'fontStyle' => 'normal',
					'textDecoration' => 'none',
					'lineHeight' => '1.5',
					'letterSpacing' => '0px',
					'wordSpacing' => '0px'
				)
			),
			'titleColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'titleTypography' => array(
				'type' => 'object',
				'default' => array(
					'fontFamily' => 'inherit',
					'fontSize' => '48px',
					'fontWeight' => '700',
					'textTransform' => 'uppercase',
					'fontStyle' => 'normal',
					'textDecoration' => 'none',
					'lineHeight' => '1.2',
					'letterSpacing' => '2px',
					'wordSpacing' => '0px'
				)
			),
			'contentColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'contentTypography' => array(
				'type' => 'object',
				'default' => array(
					'fontFamily' => 'inherit',
					'fontSize' => '18px',
					'fontWeight' => '400',
					'textTransform' => 'none',
					'fontStyle' => 'normal',
					'textDecoration' => 'none',
					'lineHeight' => '1.6',
					'letterSpacing' => '0px',
					'wordSpacing' => '0px'
				)
			),
			'primaryButtonColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'primaryButtonBackgroundColor' => array(
				'type' => 'string',
				'default' => 'rgba(255,255,255,0.9)'
			),
			'primaryButtonIconBgColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'primaryButtonIconColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'primaryButtonTypography' => array(
				'type' => 'object',
				'default' => array(
					'fontFamily' => 'inherit',
					'fontSize' => '14px',
					'fontWeight' => '600',
					'textTransform' => 'none',
					'fontStyle' => 'normal',
					'textDecoration' => 'none',
					'lineHeight' => '1.4',
					'letterSpacing' => '0px',
					'wordSpacing' => '0px'
				)
			),
			'secondaryButtonColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'secondaryButtonBackgroundColor' => array(
				'type' => 'string',
				'default' => 'rgba(0,0,0,0.8)'
			),
			'secondaryButtonIconBgColor' => array(
				'type' => 'string',
				'default' => '#4ECDC4'
			),
			'secondaryButtonIconColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'secondaryButtonTypography' => array(
				'type' => 'object',
				'default' => array(
					'fontFamily' => 'inherit',
					'fontSize' => '14px',
					'fontWeight' => '600',
					'textTransform' => 'none',
					'fontStyle' => 'normal',
					'textDecoration' => 'none',
					'lineHeight' => '1.4',
					'letterSpacing' => '0px',
					'wordSpacing' => '0px'
				)
			),
			'buttonBorderRadius' => array(
				'type' => 'string',
				'default' => '25px'
			),
			'buttonPadding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '12px',
					'right' => '30px',
					'bottom' => '12px',
					'left' => '30px'
				)
			),
			'buttonIconPadding' => array(
				'type' => 'string',
				'default' => '10px'
			),
			'buttonIconBorderRadius' => array(
				'type' => 'string',
				'default' => '50%'
			),
			'navBackgroundColor' => array(
				'type' => 'string',
				'default' => 'rgba(255,255,255,0.8)'
			),
			'navIconColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'navHoverBackgroundColor' => array(
				'type' => 'string',
				'default' => 'rgba(255,255,255,1)'
			),
			'navHoverIconColor' => array(
				'type' => 'string',
				'default' => '#000000'
			),
			'dotBackgroundColor' => array(
				'type' => 'string',
				'default' => '#cccccc'
			),
			'dotActiveColor' => array(
				'type' => 'string',
				'default' => '#4ECDC4'
			),
			'dotHoverBackgroundColor' => array(
				'type' => 'string',
				'default' => '#999999'
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'content-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-content-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Content Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'image-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-image-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Image Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'logo-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-logo-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Logo Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'post-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-post-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Post Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'product-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-product-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Product Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'product-category-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-product-category-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Product Category Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'team-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-team-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Team Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'testimonial-carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/altimate-testimonial-carousel-pro',
		'version' => '1.0.0',
		'title' => 'Altimate Testimonial Carousel Pro',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A highly customizable & responsive plugin for gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 1,
						'image' => '',
						'title' => 'Slide 1',
						'content' => 'Your slide content here',
						'buttonText' => 'Learn More',
						'buttonUrl' => '#'
					)
				)
			),
			'autoplay' => array(
				'type' => 'boolean',
				'default' => true
			),
			'autoplaySpeed' => array(
				'type' => 'number',
				'default' => 3000
			),
			'showDots' => array(
				'type' => 'number',
				'default' => true
			),
			'showArrows' => array(
				'type' => 'boolean',
				'default' => true
			),
			'infinite' => array(
				'type' => 'boolean',
				'default' => true
			),
			'slidesToShow' => array(
				'type' => 'number',
				'default' => 1
			),
			'slidesToScroll' => array(
				'type' => 'number',
				'default' => 1
			),
			'height' => array(
				'type' => 'string',
				'default' => 'auto'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'margin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'string',
				'default' => '0px'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#333333'
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'arrowColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'dotColor' => array(
				'type' => 'string',
				'default' => '#007cba'
			),
			'overlayOpacity' => array(
				'type' => 'number',
				'default' => 0.3
			),
			'contentAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'animation' => array(
				'type' => 'string',
				'default' => 'slide'
			),
			'shadow' => array(
				'type' => 'object',
				'default' => array(
					'enabled' => false,
					'horizontal' => '0px',
					'vertical' => '4px',
					'blur' => '8px',
					'spread' => '0px',
					'color' => 'rgba(0,0,0,0.1)'
				)
			)
		),
		'textdomain' => 'altimate-gutenberg-carousel-pro',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
