<?php
/*
Plugin Name: Timer by Calculator.iO
Plugin URI: https://www.calculator.io/timer/
Description: Boost your productivity with our free online Timer. Easily set countdowns, track intervals, and manage your time effectively for work, study, or daily tasks.
Version: 1.0.0
Author: www.calculator.io / Timer
Author URI: https://www.calculator.io/
License: GPLv2 or later
Text Domain: calcio_timer
*/

if (!defined('ABSPATH')) exit;

if (!function_exists('add_shortcode')) return "No direct call for Timer by www.calculator.io";

function calcio_timer_shortcode(){
    $page = 'index.html';
    return '<h2><img src="' . esc_url(plugins_url('assets/images/icon-48.png', __FILE__ )) . '" width="48" height="48">Timer</h2><div><iframe style="background:transparent; overflow: scroll" src="' . esc_url(plugins_url($page, __FILE__ )) . '" width="100%" frameBorder="0" allowtransparency="true" onload="this.style.height = this.contentWindow.document.documentElement.scrollHeight + \'px\';" id="calcio_timer_iframe"></iframe></div>';
}


add_shortcode( 'calcio_timer', 'calcio_timer_shortcode' );