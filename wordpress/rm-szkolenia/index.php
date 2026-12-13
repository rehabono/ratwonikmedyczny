<?php
get_header();
?>
<main>
	<?php get_template_part( 'template-parts/naglowek-strony', null, array( 'tytul' => is_home() ? 'Wpisy' : get_the_archive_title() ) ); ?>
	<?php get_template_part( 'template-parts/lista-wpisow' ); ?>
</main>
<?php
get_footer();
