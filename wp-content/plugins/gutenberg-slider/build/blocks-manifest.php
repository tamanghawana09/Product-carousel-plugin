<?php
// This file is generated. Do not modify it manually.
return array(
	'gutenberg-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'gutenberg/swiper-slider',
		'version' => '0.1.0',
		'title' => 'Gutenberg Slider',
		'category' => 'altimate',
		'icon' => 'slides',
		'description' => 'A customizable image slider using Swiper.js',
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
		'textdomain' => 'gutenberg-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
