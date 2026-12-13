<?php
/**
 * Strona główna.
 */
get_header();
?>
<main class="glowna">
	<?php
	foreach ( array( 'tablica', 'drogi', 'instruktor', 'zarobek', 'planer', 'historie', 'dyzur', 'wpisy', 'zgloszenie' ) as $czesc ) {
		get_template_part( 'template-parts/' . $czesc );
	}
	?>
</main>
<?php
get_footer();
