<?php
get_header();
$tytul = is_post_type_archive( 'rmsz_historia' ) ? 'Ratownicy, którzy szkolą' : get_the_archive_title();
$opis  = is_post_type_archive( 'rmsz_historia' ) ? '<p>Historie ludzi z karetek, którzy po dyżurach uczą innych ratować życie.</p>' : get_the_archive_description();
?>
<main>
	<?php get_template_part( 'template-parts/naglowek-strony', null, array( 'tytul' => $tytul, 'opis' => $opis ) ); ?>
	<?php get_template_part( 'template-parts/lista-wpisow' ); ?>
</main>
<?php
get_footer();
