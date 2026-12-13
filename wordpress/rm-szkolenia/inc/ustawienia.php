<?php
/**
 * Ustawienia motywu w Wygląd > Dostosuj > RatownikMedyczny.EU.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function rm_domyslne() {
	return array(
		'pa_url'            => 'https://pierwszapomoc.net/',
		'pa_prowadzacy_url' => 'https://pierwszapomoc.net/',
		'pa_kursant_url'    => 'https://pierwszapomoc.net/',
		'idp_url'           => 'https://idplaner.pl/',
		'idp_play_url'      => 'https://idplaner.pl/',
		'idp_firmy_url'     => 'https://idplaner.pl/',
		'medyczny_url'      => 'https://medyczny.net/',
		'miasto'            => 'Warszawa',
		'kalk_szkolenia'    => 4,
		'kalk_osoby'        => 10,
		'kalk_cena'         => 120,
		'kalk_koszt'        => 150,
		'kalk_stawka_dyzur' => 50,
		'link_asystent'     => home_url( '/asystent/' ),
		'link_leki'         => home_url( '/leki/' ),
		'link_kalkulatory'  => home_url( '/kalkulatory/' ),
		'link_checklisty'   => home_url( '/checklisty/' ),
		'kontakt_email'     => 'kontakt@ratownikmedyczny.eu',
	);
}

function rm_opt( $klucz ) {
	$d = rm_domyslne();
	return get_theme_mod( 'rm_' . $klucz, isset( $d[ $klucz ] ) ? $d[ $klucz ] : '' );
}

add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_panel( 'rm_panel', array(
		'title'    => 'RatownikMedyczny.EU',
		'priority' => 30,
	) );

	$sekcje = array(
		'rm_linki' => array( 'Linki do projektów', array(
			'pa_url'            => array( 'pierwszapomoc.net – strona główna', 'url' ),
			'pa_prowadzacy_url' => array( 'pierwszapomoc.net – strefa prowadzących', 'url' ),
			'pa_kursant_url'    => array( 'pierwszapomoc.net – strefa kursanta', 'url' ),
			'idp_url'           => array( 'idPlaner – strona główna', 'url' ),
			'idp_play_url'      => array( 'idPlaner – Google Play', 'url' ),
			'idp_firmy_url'     => array( 'idPlaner – dla placówek i firm', 'url' ),
			'medyczny_url'      => array( 'medyczny.net', 'url' ),
		) ),
		'rm_dyzur' => array( 'Na dyżurze', array(
			'miasto'           => array( 'Domyślne miasto pogody', 'text' ),
			'link_asystent'    => array( 'Link: Asystent kliniczny', 'url' ),
			'link_leki'        => array( 'Link: Leki i dawkowanie', 'url' ),
			'link_kalkulatory' => array( 'Link: Kalkulatory', 'url' ),
			'link_checklisty'  => array( 'Link: Checklisty', 'url' ),
		) ),
		'rm_kalk' => array( 'Kalkulator zarobku (wartości startowe)', array(
			'kalk_szkolenia'    => array( 'Szkoleń w miesiącu', 'number' ),
			'kalk_osoby'        => array( 'Osób na szkoleniu', 'number' ),
			'kalk_cena'         => array( 'Cena za osobę (zł)', 'number' ),
			'kalk_koszt'        => array( 'Koszt jednego szkolenia (zł)', 'number' ),
			'kalk_stawka_dyzur' => array( 'Stawka za godzinę dyżuru (zł)', 'number' ),
		) ),
		'rm_kontakt' => array( 'Kontakt i zgłoszenia', array(
			'kontakt_email' => array( 'E-mail, na który przychodzą zgłoszenia', 'email' ),
		) ),
	);

	$d = rm_domyslne();
	foreach ( $sekcje as $id => $s ) {
		$wp_customize->add_section( $id, array( 'title' => $s[0], 'panel' => 'rm_panel' ) );
		foreach ( $s[1] as $klucz => $pole ) {
			$san = 'sanitize_text_field';
			if ( 'url' === $pole[1] ) {
				$san = 'esc_url_raw';
			} elseif ( 'number' === $pole[1] ) {
				$san = 'absint';
			} elseif ( 'email' === $pole[1] ) {
				$san = 'sanitize_email';
			}
			$wp_customize->add_setting( 'rm_' . $klucz, array(
				'default'           => $d[ $klucz ],
				'sanitize_callback' => $san,
			) );
			$wp_customize->add_control( 'rm_' . $klucz, array(
				'label'   => $pole[0],
				'section' => $id,
				'type'    => $pole[1],
			) );
		}
	}
} );
