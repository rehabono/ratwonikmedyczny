<?php $rmsz_sid = 's-' . wp_unique_id(); ?>
<form class="search" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
	<label class="sr" for="<?php echo esc_attr( $rmsz_sid ); ?>">Szukaj</label>
	<input id="<?php echo esc_attr( $rmsz_sid ); ?>" type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="Czego szukasz?">
	<button class="btn red" type="submit">Szukaj</button>
</form>
