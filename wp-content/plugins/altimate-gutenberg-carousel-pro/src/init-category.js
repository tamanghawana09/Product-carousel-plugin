import { hooks } from '@wordpress/hooks';
import { getCategories, setCategories } from '@wordpress/blocks';

wp.domReady(() =>{
    wp.blocks.setCategories([
        ...wp.blocks.getCategories().filter(({ slug }) => slug !== 'altimate'),
        {
            slug: 'altimate',
            title: 'Altimate Gutenberg Carousel Blocks',
        }
    ]);
});