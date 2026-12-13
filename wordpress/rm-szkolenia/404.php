<?php
get_header();
?>
<main>
	<section class="board b404">
		<div class="wrap">
			<div>
				<p class="lbl">Błąd 404</p>
				<div class="clock">404</div>
				<p class="date">Tej strony nie ma. Wezwanie odwołane.</p>
			</div>
			<div class="b404-akcje">
				<a class="btn red" href="<?php echo esc_url( home_url( '/' ) ); ?>">Wróć na stronę główną</a>
				<?php get_search_form(); ?>
			</div>
		</div>
	</section>
</main>
<?php
get_footer();
