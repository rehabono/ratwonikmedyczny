<?php
/** Karta jednej historii (w pętli). */
$cytat = get_post_meta( get_the_ID(), 'rmsz_cytat', true );
$rola  = get_post_meta( get_the_ID(), 'rmsz_rola', true );
$mst   = get_post_meta( get_the_ID(), 'rmsz_miasto', true );
?>
<article class="hist">
	<a href="<?php the_permalink(); ?>">
		<?php if ( has_post_thumbnail() ) : ?>
			<?php the_post_thumbnail( 'rm-karta', array( 'class' => 'hist-img', 'loading' => 'lazy' ) ); ?>
		<?php else : ?>
			<span class="hist-img hist-img-pusty" aria-hidden="true"><?php echo esc_html( mb_substr( get_the_title(), 0, 1 ) ); ?></span>
		<?php endif; ?>
		<?php if ( $cytat ) : ?>
			<p class="hist-cytat">„<?php echo esc_html( $cytat ); ?>”</p>
		<?php endif; ?>
		<h3><?php the_title(); ?></h3>
		<p class="meta"><?php echo esc_html( implode( ' · ', array_filter( array( $rola, $mst ) ) ) ); ?></p>
	</a>
</article>
