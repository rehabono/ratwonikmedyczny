<?php
/**
 * Template Name: Zostań instruktorem
 * Podstrona z ofertą dla przyszłych instruktorów (np. pod reklamy).
 */
get_header();
?>
<main class="glowna">
	<?php
	foreach ( array( 'instruktor', 'zarobek', 'historie', 'planer', 'zgloszenie' ) as $czesc ) {
		get_template_part( 'template-parts/' . $czesc );
	}
	?>
</main>
<?php
get_footer();
