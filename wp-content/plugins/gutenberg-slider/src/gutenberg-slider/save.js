/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { RichText, useBlockProps } from "@wordpress/block-editor";

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */

export default function save({ attributes }) {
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
		shadow,
	} = attributes;

	const sliderStyles = {
		height: height,
		padding: `${padding.top} ${padding.right} ${padding.bottom} ${padding.left}`,
		margin: `${margin.top} ${margin.right} ${margin.bottom} ${margin.left}`,
		borderRadius: borderRadius,
		backgroundColor: backgroundColor,
		color: textColor,
		position: "relative",
		overflow: "hidden",
		boxShadow: shadow.enabled
			? `${shadow.horizontal} ${shadow.vertical} ${shadow.blur} ${shadow.spread} ${shadow.color}`
			: "none",
	};

	const sliderConfig = {
		autoplay: autoplay,
		autoplaySpeed: autoplaySpeed,
		showDots: showDots,
		showArrows: showArrows,
		infinite: infinite,
		slidesToShow: slidesToShow,
		slidesToScroll: slidesToScroll,
		animation: animation,
		arrowColor: arrowColor,
		dotColor: dotColor,
		contentAlignment: contentAlignment,
		overlayOpacity: overlayOpacity,
	};

	return (
		<div {...useBlockProps.save()}>
			<div
				className="gutenberg-slider-container"
				style={sliderStyles}
				data-slider-config={JSON.stringify(sliderConfig)}
			>
				<div className="swiper">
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
									alignItems:
										contentAlignment === 'top'
											? 'flex-start'
											: contentAlignment === 'bottom'
											? 'flex-end'
											: 'center',
									justifyContent: 'center',
									textAlign: 'center',
									position: 'relative',
									height: '600px'
								}}
							>
								{slide.image && (
									<div
										className="slide-overlay"
										style={{
											backgroundColor: `rgba(0,0,0,${overlayOpacity})`,
											position: "absolute",
											top: 0,
											left: 0,
											right: 0,
											bottom: 0,
										}}
									/>
								)}

								<div
									className="slide-content"
									style={{
										position: "relative",
										zIndex: 2,
										padding: "20px",
										width: "100%",
									}}
								>
									{slide.title && (
										<RichText.Content
											tagName="h2"
											value={slide.title}
											style={{ color: textColor, marginBottom: "10px" }}
										/>
									)}

									{slide.content && (
										<RichText.Content
											tagName="p"
											value={slide.content}
											style={{ color: textColor, marginBottom: "15px" }}
										/>
									)}

									{slide.buttonText && slide.buttonUrl && (
										<a
											href={slide.buttonUrl}
											className="slide-button"
											style={{
												display: "inline-block",
												padding: "10px 20px",
												backgroundColor: buttonColor,
												color: buttonTextColor,
												textDecoration: "none",
												borderRadius: "4px",
												marginTop: "15px",
												transition: "all 0.3s ease",
											}}
										>
											{slide.buttonText}
										</a>
									)}
								</div>
							</div>
						))}
					</div>

					{/* Swiper Navigation */}
					{showArrows && slides.length > 1 && (
						<>
							<div
								className="swiper-button-prev"
								style={{
									color: arrowColor,
									"--swiper-navigation-color": arrowColor,
									"--swiper-navigation-size": "20px",
								}}
							></div>
							<div
								className="swiper-button-next"
								style={{
									color: arrowColor,
									"--swiper-navigation-color": arrowColor,
									"--swiper-navigation-size": "20px",
								}}
							></div>
						</>
					)}

					{/* Swiper Pagination */}
					{showDots && slides.length > 1 && (
						<div
							className="swiper-pagination"
							style={{
								"--swiper-pagination-color": dotColor,
								"--swiper-pagination-bullet-inactive-opacity": "0.5",
							}}
						></div>
					)}
				</div>
			</div>
		</div>
	);
}
