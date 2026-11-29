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

namespace block_ggbcalculator;

/**
 * Tests for block_ggbcalculator.
 *
 * @package    block_ggbcalculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\PHPUnit\Framework\Attributes\CoversMethod(\block_ggbcalculator::class, 'get_content')]
final class block_ggbcalculator_test extends \advanced_testcase {
    /**
     * Data provider for test_get_content.
     *
     * @return array Datasets with the configured drawer width and whether the drawer is widened.
     */
    public static function get_content_provider(): array {
        return [
            'default_width' => ['drawerwidth' => '500', 'widened' => true],
            'custom_width' => ['drawerwidth' => '720', 'widened' => true],
            'theme_width' => ['drawerwidth' => '0', 'widened' => false],
        ];
    }

    /**
     * The block mounts the calculator and only marks the drawer for widening if a width is configured.
     *
     * @param string $drawerwidth Configured drawer width.
     * @param bool $widened Whether the block content marks the drawer for widening.
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('get_content_provider')]
    public function test_get_content(string $drawerwidth, bool $widened): void {
        global $DB;
        $this->resetAfterTest();
        $this->setAdminUser();
        set_config('drawerwidth', $drawerwidth, 'block_ggbcalculator');

        $course = $this->getDataGenerator()->create_course();
        $block = $this->getDataGenerator()->create_block('ggbcalculator', [
            'parentcontextid' => \core\context\course::instance($course->id)->id,
        ]);
        $page = new \moodle_page();
        $page->set_course($course);
        $page->set_url(new \moodle_url('/course/view.php', ['id' => $course->id]));
        $record = $DB->get_record('block_instances', ['id' => $block->id]);

        $html = block_instance('ggbcalculator', $record, $page)->get_content()->text;

        $this->assertStringContainsString('@moodle/lms/block_ggbcalculator/calculator', $html);
        $this->assertSame(1, preg_match("/data-react-props='([^']*)'/", $html, $matches));
        $props = json_decode(html_entity_decode($matches[1], ENT_QUOTES), true, flags: JSON_THROW_ON_ERROR);
        $this->assertSame((int) $drawerwidth, $props['drawerWidth']);
        $this->assertSame($widened, str_contains($html, 'block_ggbcalculator-customdrawer'));
    }
}
