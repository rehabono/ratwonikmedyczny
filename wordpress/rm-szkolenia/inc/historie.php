<?php
/**
 * Historie instruktorów: ratownicy, którzy prowadzą szkolenia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {
	register_post_type( 'rmsz_historia', array(
		'labels'        => array(
			'name'          => 'Historie instruktorów',
			'singular_name' => 'Historia instruktora',
			'add_new'       => 'Dodaj historię',
			'add_new_item'  => 'Dodaj historię instruktora',
			'edit_item'     => 'Edytuj historię',
			'all_items'     => 'Wszystkie historie',
			'menu_name'     => 'Historie',
		),
		'public'        => true,
		'has_archive'   => 'historie-instruktorow',
		'rewrite'       => array( 'slug' => 'historie-instruktorow' ),
		'menu_icon'     => 'dashicons-heart',
		'menu_position' => 6,
		'show_in_rest'  => true,
		'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail' ),
	) );

	foreach ( array( 'rmsz_miasto', 'rmsz_rola', 'rmsz_cytat' ) as $meta ) {
		register_post_meta( 'rmsz_historia', $meta, array(
			'type'              => 'string',
			'single'            => true,
			'show_in_rest'      => true,
			'sanitize_callback' => 'sanitize_text_field',
		) );
	}
} );

/** Prosta ramka z polami w edytorze. */
add_action( 'add_meta_boxes', function () {
	add_meta_box( 'rmsz_historia_dane', 'Dane instruktora', 'rmsz_historia_box', 'rmsz_historia', 'side' );
} );

function rmsz_historia_box( $post ) {
	wp_nonce_field( 'rmsz_historia_zapis', 'rmsz_historia_nonce' );
	$pola = array(
		'rmsz_rola'   => 'Kim jest (np. ratownik ZRM, 12 lat w zawodzie)',
		'rmsz_miasto' => 'Miasto',
		'rmsz_cytat'  => 'Krótki cytat na stronę główną',
	);
	foreach ( $pola as $k => $l ) {
		printf(
			'<p><label for="%1$s"><strong>%2$s</strong></label><br><input type="text" class="widefat" id="%1$s" name="%1$s" value="%3$s"></p>',
			esc_attr( $k ),
			esc_html( $l ),
			esc_attr( get_post_meta( $post->ID, $k, true ) )
		);
	}
}

add_action( 'save_post_rmsz_historia', function ( $post_id ) {
	if ( ! isset( $_POST['rmsz_historia_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['rmsz_historia_nonce'] ), 'rmsz_historia_zapis' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	foreach ( array( 'rmsz_miasto', 'rmsz_rola', 'rmsz_cytat' ) as $k ) {
		if ( isset( $_POST[ $k ] ) ) {
			update_post_meta( $post_id, $k, sanitize_text_field( wp_unslash( $_POST[ $k ] ) ) );
		}
	}
} );
