<?php
/**
 * Plugin Name: TecnoSoul Radio Player
 * Plugin URI: https://github.com/TecnoSoul/tecnosoul-radio-player
 * Description: Live audio stream player. Plays one stream at a time and reconnects by itself. Usage: [tecnosoul_radio_player stream_url="https://..." station_name="My Radio"]
 * Version: 2.1.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: TecnoSoul
 * License: MIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const TECNOSOUL_RADIO_PLAYER_VERSION = '2.1.0';

/**
 * Loaded on every page on purpose: page builders that cache a widget's HTML
 * (Elementor does) may skip the shortcode callback, and with it the script.
 */
function tecnosoul_radio_player_enqueue() {
	wp_enqueue_script(
		'tecnosoul-radio-player',
		plugin_dir_url( __FILE__ ) . 'assets/tecnosoul-radio-player.js',
		array(),
		TECNOSOUL_RADIO_PLAYER_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'tecnosoul_radio_player_enqueue' );

function tecnosoul_radio_player_shortcode( $atts ) {
	$a = shortcode_atts(
		array(
			'stream_url'    => '',
			'station_name'  => '',
			'station_image' => '',
			'accent_color'  => '',
			'theme'         => 'light',
		),
		$atts,
		'tecnosoul_radio_player'
	);

	$a['stream_url']    = esc_url_raw( $a['stream_url'], array( 'http', 'https' ) );
	$a['station_image'] = esc_url_raw( $a['station_image'], array( 'http', 'https' ) );

	if ( '' === $a['stream_url'] ) {
		return current_user_can( 'edit_posts' )
			? '<p>TecnoSoul Radio Player: falta un stream_url válido (http o https).</p>'
			: '';
	}

	$html = '<tecnosoul-radio-player';
	foreach ( $a as $name => $value ) {
		if ( '' !== $value ) {
			$html .= sprintf( ' %s="%s"', str_replace( '_', '-', $name ), esc_attr( $value ) );
		}
	}
	return $html . '></tecnosoul-radio-player>';
}
add_shortcode( 'tecnosoul_radio_player', 'tecnosoul_radio_player_shortcode' );

// Name used up to 2.0.0, so that existing pages keep working.
add_shortcode( 'live_audio_player', 'tecnosoul_radio_player_shortcode' );
