<?php
/** idPlaner – praca i współpraca. */
?>
<section class="sec planer" id="planer" aria-labelledby="planer-h">
	<div class="wrap planer-grid">
		<div class="tel" aria-hidden="true">
			<div class="tel-ekran">
				<div class="tel-bar"><b>idPlaner</b><span>grudzień</span></div>
				<ul class="dni">
					<li><span class="d">pon<b>14</b></span><span class="dz zrm">ZRM · 7:00–19:00</span></li>
					<li><span class="d">wt<b>15</b></span><span class="dz wol">Wolne</span></li>
					<li><span class="d">śr<b>16</b></span><span class="dz szk">Szkolenie w firmie · 9:00–15:00</span></li>
					<li><span class="d">czw<b>17</b></span><span class="dz sor">SOR · 19:00–7:00</span></li>
					<li><span class="d">pt<b>18</b></span><span class="dz zam">Prośba o zamianę · 1 osoba wolna</span></li>
					<li><span class="d">sob<b>19</b></span><span class="dz szk">Szkolenie w szkole · 10:00–13:00</span></li>
				</ul>
				<div class="tel-sum"><span>W tym miesiącu</span><b>168 h</b><span>3 miejsca pracy</span></div>
			</div>
		</div>
		<div>
			<p class="kicker">Praca i współpraca</p>
			<h2 id="planer-h">Dyżury, szkolenia i zamiany w jednym kalendarzu</h2>
			<p class="lead">Pracujesz w ZRM, na SOR i jeszcze szkolisz? idPlaner zbiera wszystko w jednym miejscu, każde miejsce pracy w swoim kolorze. Od razu widać, kiedy masz wolne na szkolenie i kto z zespołu może wziąć Twój dyżur.</p>
			<ul class="lista-cech">
				<li><?php echo rmsz_ikona( 'kalendarz' ); // phpcs:ignore ?><span><b>Kilka miejsc pracy, jeden kalendarz.</b> Bez przepisywania grafików.</span></li>
				<li><?php echo rmsz_ikona( 'zamiana' ); // phpcs:ignore ?><span><b>Szybkie zamiany dyżurów.</b> Widać, kto ma wolne w danym dniu.</span></li>
				<li><?php echo rmsz_ikona( 'kalk' ); // phpcs:ignore ?><span><b>Godziny i nadgodziny same się liczą.</b> Także wymiar etatu.</span></li>
				<li><?php echo rmsz_ikona( 'ludzie' ); // phpcs:ignore ?><span><b>Dla kierowników i firm.</b> Automatyczny grafik, urlopy, szybkie wezwanie do pracy.</span></li>
			</ul>
			<div class="acts">
				<a class="btn red" href="<?php echo esc_url( rmsz_opt( 'idp_play_url' ) ); ?>">Pobierz idPlaner</a>
				<a class="btn" href="<?php echo esc_url( rmsz_opt( 'idp_firmy_url' ) ); ?>">Dla placówek i firm</a>
			</div>
			<p class="mala">Bezpłatny dla pracowników. Android w Google Play, wersja na iPhone'a wkrótce.</p>
		</div>
	</div>
</section>
