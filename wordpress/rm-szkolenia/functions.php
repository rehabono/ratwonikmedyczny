<?php
/**
 * RM Szkolenia – funkcje motywu.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'RM_VER', '1.0.0' );

require get_template_directory() . '/inc/ustawienia.php';
require get_template_directory() . '/inc/historie.php';
require get_template_directory() . '/inc/zgloszenia.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 60, 'width' => 240, 'flex-width' => true, 'flex-height' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_image_size( 'rm-karta', 720, 480, true );
	register_nav_menus( array(
		'glowne' => 'Menu główne',
		'stopka' => 'Menu w stopce',
	) );
} );

add_action( 'wp_enqueue_scripts', function () {
	$uri = get_template_directory_uri();
	wp_enqueue_style( 'rm-fonts', $uri . '/assets/css/fonts.css', array(), RM_VER );
	wp_enqueue_style( 'rm-main', $uri . '/assets/css/main.css', array( 'rm-fonts' ), RM_VER );
	wp_enqueue_script( 'rm-main', $uri . '/assets/js/main.js', array(), RM_VER, array( 'strategy' => 'defer', 'in_footer' => true ) );
	wp_localize_script( 'rm-main', 'RM', array(
		'miasto'     => rm_opt( 'miasto' ),
		'stawkaDyz'  => (float) rm_opt( 'kalk_stawka_dyzur' ),
	) );
} );

/** Podgląd fontów, żeby tekst nie skakał przy ładowaniu. */
add_action( 'wp_head', function () {
	$uri = get_template_directory_uri() . '/assets/fonts/';
	foreach ( array( 'big-shoulders-display-latin.woff2', 'archivo-latin.woff2' ) as $f ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $uri . $f ) );
	}
	echo '<meta name="theme-color" content="#011448">' . "\n";
}, 1 );

/** Domyślne menu, dopóki właściciel nie ustawi własnego w Wygląd > Menu. */
function rm_menu_domyslne() {
	$home  = home_url( '/' );
	$items = array(
		$home . '#instruktor' => 'Zostań instruktorem',
		$home . '#zarobek'    => 'Ile zarobisz',
		$home . '#planer'     => 'idPlaner',
		$home . '#historie'   => 'Historie',
		$home . '#dyzur'      => 'Na dyżurze',
	);
	echo '<ul class="menu">';
	foreach ( $items as $url => $label ) {
		printf( '<li><a href="%s">%s</a></li>', esc_url( $url ), esc_html( $label ) );
	}
	echo '</ul>';
}

/** Ikony SVG (stroke). */
function rm_ikona( $nazwa ) {
	$p = array(
		'czat'     => '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
		'lek'      => '<rect x="3" y="9" width="18" height="7" rx="3.5"/><path d="M12 9v7"/>',
		'kalk'     => '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
		'lista'    => '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7 5M3.5 12l1.5 1.5L7 11M3.5 18l1.5 1.5L7 17"/>',
		'tablica'  => '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 9h6M7 12h4"/>',
		'kalendarz'=> '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M7 17h3M13 14h4"/>',
		'serce'    => '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M5 12h3l2-3 3 6 2-3h4"/>',
		'qr'       => '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4M20 17v3"/>',
		'quiz'     => '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17v.01"/>',
		'teczka'   => '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
		'zamiana'  => '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
		'telefon'  => '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
		'lupa'     => '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
		'ludzie'   => '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-4.9"/>',
	);
	$d = isset( $p[ $nazwa ] ) ? $p[ $nazwa ] : '';
	return '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' . $d . '</svg>';
}

/** Krótszy fragment wpisu. */
add_filter( 'excerpt_length', function () {
	return 24;
} );
add_filter( 'excerpt_more', function () {
	return '…';
} );
