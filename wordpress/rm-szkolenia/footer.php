<?php
/**
 * Stopka.
 */
$home = home_url( '/' );
?>
<footer class="stopka">
	<div class="wrap">
		<div>
			<b class="stopka-logo">RatownikMedyczny.EU</b>
			<p class="stopka-opis">Strona dla ratowników medycznych, którzy chcą robić więcej niż dyżury: szkolić, dorabiać i mieć pracę pod kontrolą.</p>
			<p class="sos">W zagrożeniu życia dzwoń <b>112</b> lub <b>999</b></p>
		</div>
		<div>
			<h2>Nasze projekty</h2>
			<ul>
				<li><a href="<?php echo esc_url( rmsz_opt( 'pa_url' ) ); ?>">pierwszapomoc.net</a></li>
				<li><a href="<?php echo esc_url( rmsz_opt( 'idp_url' ) ); ?>">idPlaner</a></li>
				<li><a href="<?php echo esc_url( rmsz_opt( 'medyczny_url' ) ); ?>">medyczny.net</a></li>
			</ul>
		</div>
		<div>
			<h2>Na stronie</h2>
			<?php
			if ( has_nav_menu( 'stopka' ) ) {
				wp_nav_menu( array( 'theme_location' => 'stopka', 'container' => false, 'depth' => 1 ) );
			} else {
				rmsz_menu_domyslne();
			}
			?>
		</div>
		<div>
			<h2>Kontakt</h2>
			<ul>
				<li><a href="mailto:<?php echo esc_attr( antispambot( rmsz_opt( 'kontakt_email' ) ) ); ?>"><?php echo esc_html( antispambot( rmsz_opt( 'kontakt_email' ) ) ); ?></a></li>
				<li><a href="<?php echo esc_url( $home . '#zgloszenie' ); ?>">Formularz zgłoszeniowy</a></li>
				<?php if ( get_privacy_policy_url() ) : ?>
					<li><a href="<?php echo esc_url( get_privacy_policy_url() ); ?>">Polityka prywatności</a></li>
				<?php endif; ?>
			</ul>
		</div>
	</div>
	<div class="wrap stopka-dol">
		<small>© <?php echo esc_html( gmdate( 'Y' ) ); ?> RatownikMedyczny.EU. Strona nie zastępuje szkolenia ani porady medycznej.</small>
	</div>
</footer>

<nav class="dock" aria-label="Menu na telefonie">
	<a href="<?php echo esc_url( $home . '#instruktor' ); ?>">Szkolenia</a>
	<a href="<?php echo esc_url( $home . '#zarobek' ); ?>">Zarobek</a>
	<a class="rm" href="<?php echo esc_url( $home ); ?>" aria-label="Strona główna">RM</a>
	<a href="<?php echo esc_url( $home . '#planer' ); ?>">idPlaner</a>
	<a href="<?php echo esc_url( $home . '#dyzur' ); ?>">Dyżur</a>
</nav>
<?php wp_footer(); ?>
</body>
</html>
