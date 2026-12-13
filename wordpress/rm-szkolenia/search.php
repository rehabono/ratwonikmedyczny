<?php
get_header();
?>
<main>
	<?php get_template_part( 'template-parts/naglowek-strony', null, array( 'tytul' => 'Wyniki dla: ' . esc_html( get_search_query() ) ) ); ?>
	<?php get_template_part( 'template-parts/lista-wpisow' ); ?>
</main>
<?php
get_footer();
