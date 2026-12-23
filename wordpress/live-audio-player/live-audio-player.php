<?php
/**
 * Plugin Name: LiveAudioPlayer
 * Plugin URI: https://github.com/TecnoSoul/LiveAudioPlayer
 * Description: Live audio stream player. Plays one stream at a time and reconnects by itself. Usage: [live_audio_player stream_url="https://..." station_name="My Radio"]
 * Version: 2.0.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: TecnoSoul
 * License: MIT
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const LIVE_AUDIO_PLAYER_VERSION = '2.0.0';

/**
 * Loaded on every page on purpose: page builders that cache a widget's HTML
 * (Elementor does) may skip the shortcode callback, and with it the script.
 */
function live_audio_player_enqueue() {
	wp_enqueue_script(
		'live-audio-player',
		plugin_dir_url( __FILE__ ) . 'assets/live-audio-player.js',
		array(),
		LIVE_AUDIO_PLAYER_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'live_audio_player_enqueue' );

function live_audio_player_shortcode( $atts ) {
	$a = shortcode_atts(
		array(
			'stream_url'    => '',
			'station_name'  => '',
			'station_image' => '',
			'accent_color'  => '',
			'theme'         => 'light',
		),
		$atts,
		'live_audio_player'
	);

	$a['stream_url']    = esc_url_raw( $a['stream_url'], array( 'http', 'https' ) );
	$a['station_image'] = esc_url_raw( $a['station_image'], array( 'http', 'https' ) );

	if ( '' === $a['stream_url'] ) {
		return current_user_can( 'edit_posts' )
			? '<p>LiveAudioPlayer: falta un stream_url válido (http o https).</p>'
			: '';
	}

	$html = '<live-audio-player';
	foreach ( $a as $name => $value ) {
		if ( '' !== $value ) {
			$html .= sprintf( ' %s="%s"', str_replace( '_', '-', $name ), esc_attr( $value ) );
		}
	}
	return $html . '></live-audio-player>';
}
add_shortcode( 'live_audio_player', 'live_audio_player_shortcode' );
