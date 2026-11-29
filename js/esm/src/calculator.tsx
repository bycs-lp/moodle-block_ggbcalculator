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
 * GeoGebra graphing calculator with the Bavarian exam feature set (bayern_gr).
 *
 * @module     block_ggbcalculator/calculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useId, useRef, useState} from 'react';

// The core ESLint config (no-unused-vars without the TypeScript variant) flags parameter names in type signatures.
/* eslint-disable no-unused-vars */
type GGBApi = {setSize: (width: number, height: number) => void};
type GGBAppletConstructor = new (parameters: Record<string, unknown>, html5NoWebSimple: boolean) => {inject: (id: string) => void};
type MoodleUtil = {js_pending: (key: string) => void; js_complete: (key: string) => void};
/* eslint-enable no-unused-vars */

const ggbWindow = window as unknown as {GGBApplet?: GGBAppletConstructor; M: {util: MoodleUtil}};

interface Props {
    deployUrl: string;
    language: string;
    drawerWidth: number;
    label: string;
    loadError: string;
}

const APPLET_HEIGHT = 500;

const PENDING_KEY = 'block_ggbcalculator/calculator:load';

let deployScript: Promise<GGBAppletConstructor> | null = null;

/**
 * Loads the GeoGebra deployment script once per page.
 *
 * @param url URL of deployggb.js
 * @returns Promise resolved with the GGBApplet constructor
 */
const loadDeployScript = (url: string): Promise<GGBAppletConstructor> => {
    if (ggbWindow.GGBApplet) {
        return Promise.resolve(ggbWindow.GGBApplet);
    }
    if (!deployScript) {
        deployScript = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = url;
            script.onload = () => {
                if (ggbWindow.GGBApplet) {
                    resolve(ggbWindow.GGBApplet);
                } else {
                    deployScript = null;
                    reject(new Error(`${url} did not define GGBApplet`));
                }
            };
            script.onerror = () => {
                deployScript = null;
                reject(new Error(`Could not load ${url}`));
            };
            document.head.appendChild(script);
        });
    }
    return deployScript;
};

export default function Calculator({deployUrl, language, drawerWidth, label, loadError}: Props) {
    const containerId = `block_ggbcalculator_${useId().replace(/[^\w-]/g, '')}`;
    const wrapper = useRef<HTMLDivElement>(null);
    const container = useRef<HTMLDivElement>(null);
    const injected = useRef(false);
    const api = useRef<GGBApi | null>(null);
    const [failed, setFailed] = useState(false);

    // The drawer CSS in styles.css reads this variable; 0 keeps the width of the theme.
    useEffect(() => {
        if (drawerWidth > 0) {
            document.documentElement.style.setProperty('--block-ggbcalculator-drawer-width', `${drawerWidth}px`);
        }
    }, [drawerWidth]);

    useEffect(() => {
        // Only loading the deployment script is tracked for Behat, the applet itself loads its code from GeoGebra.
        ggbWindow.M.util.js_pending(PENDING_KEY);
        loadDeployScript(deployUrl).then((GGBApplet) => {
            // React may run this effect twice (strict mode) and the component may be unmounted meanwhile.
            if (injected.current || !container.current) {
                return;
            }
            injected.current = true;
            new GGBApplet({
                appName: 'suite',
                featureSet: 'bayern_gr',
                vendor: 'bycs',
                language,
                width: container.current.clientWidth,
                height: APPLET_HEIGHT,
                showToolBar: true,
                showAlgebraInput: true,
                showMenuBar: false,
                showZoomButtons: true,
                showFullscreenButton: true,
                enableFileFeatures: false,
                disableJavaScript: true,
                appletOnLoad: (loadedapi: GGBApi) => {
                    api.current = loadedapi;
                },
            }, true).inject(containerId);
            return;
        }).catch(() => setFailed(true)).finally(() => ggbWindow.M.util.js_complete(PENDING_KEY));
    }, [deployUrl, language, containerId]);

    // Resize the applet with the block (e.g. when the drawer width changes) instead of only scaling it.
    useEffect(() => {
        if (!wrapper.current) {
            return undefined;
        }
        let frame = 0;
        const observer = new ResizeObserver(([entry]) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const width = Math.floor(entry.contentRect.width);
                // The width is 0 while the block is not rendered, e.g. in a closed drawer on small screens.
                if (api.current && width > 0) {
                    api.current.setSize(width, APPLET_HEIGHT);
                }
            });
        });
        observer.observe(wrapper.current);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, []);

    if (failed) {
        return <div className="alert alert-danger mb-0" role="alert">{loadError}</div>;
    }
    return (
        <div className="block_ggbcalculator_applet w-100 overflow-hidden" ref={wrapper} role="region" aria-label={label}>
            <div id={containerId} ref={container} />
        </div>
    );
}
