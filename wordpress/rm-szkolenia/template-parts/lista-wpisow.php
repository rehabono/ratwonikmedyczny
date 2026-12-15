<?php
/** Lista wpisów z paginacją (główna pętla). */
?>
<div class="wrap sec">
	<?php if ( have_posts() ) : ?>
		<?php if ( 'rmsz_historia' === get_post_type() ) : ?>
			<div class="hist-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/karta-historii' );
				endwhile;
				?>
			</div>
		<?php else : ?>
			<ul class="list">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<li><a href="<?php the_permalink(); ?>">
						<span class="row1"><span class="meta"><?php echo esc_html( get_the_date( 'j.m.Y' ) ); ?></span></span>
						<h3><?php the_title(); ?></h3>
						<span class="ex"><?php echo esc_html( wp_strip_all_tags( get_the_excerpt() ) ); ?></span>
					</a></li>
				<?php endwhile; ?>
			</ul>
		<?php endif; ?>
		<div class="paginacja"><?php the_posts_pagination( array( 'prev_text' => 'Nowsze', 'next_text' => 'Starsze' ) ); ?></div>
	<?php else : ?>
		<p class="pusto">Nic tu jeszcze nie ma.</p>
		<?php get_search_form(); ?>
	<?php endif; ?>
</div>
