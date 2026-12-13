<?php
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<main>
		<?php get_template_part( 'template-parts/naglowek-strony', null, array( 'tytul' => get_the_title() ) ); ?>
		<article class="wrap tresc sec"><?php the_content(); ?></article>
	</main>
	<?php
endwhile;
get_footer();
