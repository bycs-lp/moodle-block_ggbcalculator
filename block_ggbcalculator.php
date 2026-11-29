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
 * Block embedding the GeoGebra graphing calculator with the Bavarian exam feature set.
 *
 * @package    block_ggbcalculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class block_ggbcalculator extends block_base {
    /**
     * Sets the block title.
     */
    public function init(): void {
        $this->title = get_string('pluginname', 'block_ggbcalculator');
    }

    #[\Override]
    public function get_content(): stdClass {
        if ($this->content !== null) {
            return $this->content;
        }

        $this->content = new stdClass();
        $this->content->footer = '';
        $this->content->text = $this->page->get_renderer('core')->render_from_template('block_ggbcalculator/calculator', [
            'deployurl' => get_config('block_ggbcalculator', 'deployggb'),
            'language' => current_language(),
            'drawerwidth' => (int) get_config('block_ggbcalculator', 'drawerwidth'),
        ]);
        return $this->content;
    }

    #[\Override]
    public function instance_allow_multiple(): bool {
        return false;
    }

    #[\Override]
    public function has_config(): bool {
        return true;
    }

    #[\Override]
    public function applicable_formats(): array {
        return [
            'course-view' => true,
            'mod' => true,
            'my' => true,
            'site' => true,
        ];
    }
}
