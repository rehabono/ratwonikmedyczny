<?php
/**
 * Formularz „Chcę szkolić / Opowiem swoją historię”.
 * Każde zgłoszenie jest zapisywane w panelu (Zgłoszenia) i wysyłane e-mailem.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function rmsz_zgloszenie_tematy() {
	return array(
		'instruktor' => 'Chcę prowadzić szkolenia pierwszej pomocy',
		'historia'   => 'Szkolę już i chcę opowiedzieć swoją historię',
		'planer'     => 'Chcę wdrożyć idPlaner w zespole lub firmie',
		'inne'       => 'Współpraca lub inna sprawa',
	);
}

add_action( 'init', function () {
	register_post_type( 'rmsz_zgloszenie', array(
		'labels'          => array(
			'name'          => 'Zgłoszenia',
			'singular_name' => 'Zgłoszenie',
			'menu_name'     => 'Zgłoszenia',
			'all_items'     => 'Wszystkie zgłoszenia',
			'edit_item'     => 'Zgłoszenie',
		),
		'public'          => false,
		'show_ui'         => true,
		'menu_icon'       => 'dashicons-email-alt',
		'menu_position'   => 7,
		'supports'        => array( 'title', 'editor' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
	) );
} );

add_action( 'admin_post_nopriv_rmsz_zgloszenie', 'rmsz_obsluz_zgloszenie' );
add_action( 'admin_post_rmsz_zgloszenie', 'rmsz_obsluz_zgloszenie' );

function rmsz_obsluz_zgloszenie() {
	$powrot = wp_get_referer() ? wp_get_referer() : home_url( '/' );
	$powrot = remove_query_arg( 'zgloszenie', $powrot );

	if ( ! isset( $_POST['rmsz_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['rmsz_nonce'] ), 'rmsz_zgloszenie' ) ) {
		wp_safe_redirect( add_query_arg( 'zgloszenie', 'blad', $powrot ) . '#zgloszenie' );
		exit;
	}
	// Pułapka na boty: pole niewidoczne dla ludzi.
	if ( ! empty( $_POST['rmsz_www'] ) ) {
		wp_safe_redirect( add_query_arg( 'zgloszenie', 'ok', $powrot ) . '#zgloszenie' );
		exit;
	}

	$imie   = isset( $_POST['rmsz_imie'] ) ? sanitize_text_field( wp_unslash( $_POST['rmsz_imie'] ) ) : '';
	$email  = isset( $_POST['rmsz_email'] ) ? sanitize_email( wp_unslash( $_POST['rmsz_email'] ) ) : '';
	$miasto = isset( $_POST['rmsz_miasto'] ) ? sanitize_text_field( wp_unslash( $_POST['rmsz_miasto'] ) ) : '';
	$temat  = isset( $_POST['rmsz_temat'] ) ? sanitize_key( $_POST['rmsz_temat'] ) : 'inne';
	$tresc  = isset( $_POST['rmsz_tresc'] ) ? sanitize_textarea_field( wp_unslash( $_POST['rmsz_tresc'] ) ) : '';
	$zgoda  = ! empty( $_POST['rmsz_zgoda'] );

	$tematy = rmsz_zgloszenie_tematy();
	if ( ! isset( $tematy[ $temat ] ) ) {
		$temat = 'inne';
	}
	if ( '' === $imie || ! is_email( $email ) || ! $zgoda ) {
		wp_safe_redirect( add_query_arg( 'zgloszenie', 'brak', $powrot ) . '#zgloszenie' );
		exit;
	}

	$opis = sprintf(
		"Temat: %s\nImię: %s\nE-mail: %s\nMiasto: %s\n\n%s",
		$tematy[ $temat ],
		$imie,
		$email,
		$miasto,
		$tresc
	);

	wp_insert_post( array(
		'post_type'    => 'rmsz_zgloszenie',
		'post_status'  => 'private',
		'post_title'   => $imie . ' – ' . $tematy[ $temat ],
		'post_content' => $opis,
	) );

	$do = rmsz_opt( 'kontakt_email' );
	if ( ! is_email( $do ) ) {
		$do = get_option( 'admin_email' );
	}
	wp_mail(
		$do,
		'[RatownikMedyczny.EU] ' . $tematy[ $temat ],
		$opis,
		array( 'Reply-To: ' . $imie . ' <' . $email . '>' )
	);

	wp_safe_redirect( add_query_arg( 'zgloszenie', 'ok', $powrot ) . '#zgloszenie' );
	exit;
}
