<?php
/**
 * Nagłówek.
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="top">
	<div class="wrap nav">
		<?php if ( has_custom_logo() ) : ?>
			<div class="logo-img"><?php the_custom_logo(); ?></div>
		<?php else : ?>
			<a class="logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="RatownikMedyczny.EU, strona główna">
				<b>Ratownik<span>Medyczny</span>.EU</b>
				<small>Ratujesz. Uczysz. Planujesz.</small>
			</a>
		<?php endif; ?>
		<nav class="menu-glowne" id="menu-glowne" aria-label="Menu główne">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'glowne',
				'container'      => false,
				'fallback_cb'    => 'rmsz_menu_domyslne',
				'depth'          => 1,
			) );
			?>
		</nav>
		<div class="acct">
			<a class="btn red" href="<?php echo esc_url( home_url( '/#zgloszenie' ) ); ?>">Chcę szkolić</a>
			<button class="burger" type="button" aria-controls="menu-glowne" aria-expanded="false"><span class="sr">Menu</span><i></i></button>
		</div>
	</div>
	<div class="lightbar" aria-hidden="true"></div>
</header>
<div id="tresc"></div>
