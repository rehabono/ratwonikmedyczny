<?php
/** Granatowy pasek z tytułem podstrony. $args['tytul'], $args['opis']. */
$tytul = isset( $args['tytul'] ) ? $args['tytul'] : '';
$opis  = isset( $args['opis'] ) ? $args['opis'] : '';
?>
<section class="pas">
	<div class="wrap">
		<h1><?php echo wp_kses_post( $tytul ); ?></h1>
		<?php if ( $opis ) : ?><div class="pas-opis"><?php echo wp_kses_post( $opis ); ?></div><?php endif; ?>
	</div>
</section>
