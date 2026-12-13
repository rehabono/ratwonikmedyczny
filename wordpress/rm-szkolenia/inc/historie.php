<?php
/**
 * Historie instruktorów: ratownicy, którzy prowadzą szkolenia.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {
	register_post_type( 'rm_historia', array(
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
		'has_archive'   => 'historie',
		'rewrite'       => array( 'slug' => 'historie' ),
		'menu_icon'     => 'dashicons-heart',
		'menu_position' => 6,
		'show_in_rest'  => true,
		'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail' ),
	) );

	foreach ( array( 'rm_miasto', 'rm_rola', 'rm_cytat' ) as $meta ) {
		register_post_meta( 'rm_historia', $meta, array(
			'type'              => 'string',
			'single'            => true,
			'show_in_rest'      => true,
			'sanitize_callback' => 'sanitize_text_field',
		) );
	}
} );

/** Prosta ramka z polami w edytorze. */
add_action( 'add_meta_boxes', function () {
	add_meta_box( 'rm_historia_dane', 'Dane instruktora', 'rm_historia_box', 'rm_historia', 'side' );
} );

function rm_historia_box( $post ) {
	wp_nonce_field( 'rm_historia_zapis', 'rm_historia_nonce' );
	$pola = array(
		'rm_rola'   => 'Kim jest (np. ratownik ZRM, 12 lat w zawodzie)',
		'rm_miasto' => 'Miasto',
		'rm_cytat'  => 'Krótki cytat na stronę główną',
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

add_action( 'save_post_rm_historia', function ( $post_id ) {
	if ( ! isset( $_POST['rm_historia_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['rm_historia_nonce'] ), 'rm_historia_zapis' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	foreach ( array( 'rm_miasto', 'rm_rola', 'rm_cytat' ) as $k ) {
		if ( isset( $_POST[ $k ] ) ) {
			update_post_meta( $post_id, $k, sanitize_text_field( wp_unslash( $_POST[ $k ] ) ) );
		}
	}
} );
