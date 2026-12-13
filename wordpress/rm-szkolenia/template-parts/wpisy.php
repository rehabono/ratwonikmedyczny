<?php
/** Najnowsze wpisy (pokazuje się, gdy są wpisy). */
$q = new WP_Query( array(
	'post_type'           => 'post',
	'posts_per_page'      => 4,
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
) );
if ( ! $q->have_posts() ) {
	return;
}
$blog = get_option( 'page_for_posts' ) ? get_permalink( get_option( 'page_for_posts' ) ) : home_url( '/?post_type=post' );
?>
<section class="sec" id="aktualnosci" aria-labelledby="akt-h">
	<div class="wrap">
		<div class="head">
			<div><h2 id="akt-h">Najnowsze</h2><p>O szkoleniach, pracy i życiu między dyżurami.</p></div>
			<a class="btn" href="<?php echo esc_url( $blog ); ?>">Wszystkie wpisy</a>
		</div>
		<ul class="list">
			<?php
			while ( $q->have_posts() ) :
				$q->the_post();
				$kat = get_the_category();
				?>
				<li><a href="<?php the_permalink(); ?>">
					<span class="row1"><?php if ( $kat ) : ?><span class="cat"><?php echo esc_html( $kat[0]->name ); ?></span><?php endif; ?><span class="meta"><?php echo esc_html( get_the_date( 'j.m.Y' ) ); ?></span></span>
					<h3><?php the_title(); ?></h3>
				</a></li>
			<?php endwhile; wp_reset_postdata(); ?>
		</ul>
	</div>
</section>
