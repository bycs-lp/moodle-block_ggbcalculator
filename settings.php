<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Admin settings for block_ggbcalculator.
 *
 * @package    block_ggbcalculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {
    $settings->add(new admin_setting_configtext(
        'block_ggbcalculator/deployggb',
        new lang_string('deployggb', 'block_ggbcalculator'),
        new lang_string('deployggb_desc', 'block_ggbcalculator'),
        'https://www.geogebra.org/apps/deployggb.js',
        '/^https:\/\/\S+$/'
    ));
    $settings->add(new admin_setting_configtext(
        'block_ggbcalculator/drawerwidth',
        new lang_string('drawerwidth', 'block_ggbcalculator'),
        new lang_string('drawerwidth_desc', 'block_ggbcalculator'),
        '500',
        '/^\d+$/'
    ));
}
