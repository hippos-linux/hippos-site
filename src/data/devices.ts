import type { UpdateTarget } from '../lib/manifest';
import { IMAGES } from './images';
import rk3326 from './handhelds/arm64-rk3326.json';
import rk3566 from './handhelds/arm64-rk3566.json';

interface HandheldList {
	page: { chip: string };
	autoDetected: string[];
	boards: { name: string; hint?: string }[];
}

export type Setup = 'none' | 'setup-page';

export interface Device {
	name: string;
	target: UpdateTarget;
	setup: Setup;
	note?: string;
}

export const SETUP_LABELS: Record<Setup, string> = {
	none: 'No setup',
	'setup-page': 'Setup page',
};

export const SETUP_PAGE_HELP =
	'Setup page: after writing the card, open "HippOS Setup.html" on its Tools drive in Chrome or Edge and pick your handheld.';

const FIXED_DEVICES: Device[] = [
	{ name: 'Desktop or laptop PC (64-bit x86, UEFI)', target: 'amd64-generic', setup: 'none' },
	{ name: 'Mini PC (64-bit x86, UEFI)', target: 'amd64-generic', setup: 'none' },
	{ name: 'Steam Deck', target: 'amd64-generic', setup: 'none' },
	{ name: 'ASUS ROG Ally / Ally X', target: 'amd64-generic', setup: 'none' },
	{ name: 'Lenovo Legion Go / Go S', target: 'amd64-generic', setup: 'none' },
	{ name: 'MSI Claw', target: 'amd64-generic', setup: 'none' },
	{ name: 'AYANEO handhelds', target: 'amd64-generic', setup: 'none' },
	{ name: 'GPD handhelds', target: 'amd64-generic', setup: 'none' },
	{ name: 'OneXPlayer handhelds', target: 'amd64-generic', setup: 'none' },
	{ name: 'Raspberry Pi 4', target: 'arm64-rpi', setup: 'none' },
	{ name: 'Raspberry Pi 5', target: 'arm64-rpi', setup: 'none' },
];

const HANDHELD_LISTS: Partial<Record<string, HandheldList>> = {
	'arm64-rk3326': rk3326,
	'arm64-rk3566': rk3566,
};

function boardNote(hint?: string): string | undefined {
	return hint && !hint.includes('.txt') ? hint : undefined;
}

function handheldDevices(target: UpdateTarget, list: HandheldList): Device[] {
	return [
		...list.autoDetected.map((name): Device => ({ name, target, setup: 'none' })),
		...list.boards.map((board): Device => ({ name: board.name, target, setup: 'setup-page', note: boardNote(board.hint) })),
	];
}

const publishedTargets = IMAGES.map((image) => image.target);

export const DEVICES: Device[] = [
	...FIXED_DEVICES,
	...publishedTargets.flatMap((target) => {
		const list = HANDHELD_LISTS[target];
		return list ? handheldDevices(target, list) : [];
	}),
]
	.filter((device) => publishedTargets.includes(device.target));
