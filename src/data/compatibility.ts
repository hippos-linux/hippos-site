export type Status = 'working' | 'tested' | 'experimental' | 'unreported';

export interface Device {
	name: string;
	status: Status;
	note?: string;
}

export interface DeviceGroup {
	title: string;
	image: string;
	note?: string;
	devices: Device[];
}

// Set a device's status only from tester reports or our own testing; use 'unreported' when nobody has tried it.
export const STATUS_LABELS: Record<Status, string> = {
	working: 'Works (tester reports)',
	tested: 'Works (tested by us)',
	experimental: 'Experimental',
	unreported: 'No reports yet',
};

export const DEVICE_GROUPS: DeviceGroup[] = [
	{
		title: 'PC handhelds',
		image: 'PC image',
		note: 'Built-in controls moved to InputPlumber recently and have not been rechecked on every model yet.',
		devices: [
			{ name: 'Steam Deck', status: 'working' },
			{ name: 'ROG Ally / Ally X', status: 'working' },
			{ name: 'MSI Claw A1M', status: 'working' },
			{ name: 'AYANEO 2021', status: 'working' },
			{ name: 'OneXPlayer Mini', status: 'working' },
			{ name: 'Legion Go', status: 'unreported' },
		],
	},
	{
		title: 'Mini PCs and desktops',
		image: 'PC image',
		devices: [
			{ name: 'Beelink SER9, Mini S12 Pro, SEi8', status: 'working' },
			{ name: 'Minisforum HX90', status: 'working' },
			{ name: 'Intel NUC6', status: 'working' },
			{ name: 'Desktop PCs with AMD, Intel or NVIDIA graphics', status: 'working', note: 'Older NVIDIA cards get a legacy driver.' },
		],
	},
	{
		title: 'Raspberry Pi',
		image: 'Raspberry Pi image',
		devices: [
			{ name: 'Raspberry Pi 5', status: 'tested' },
			{ name: 'Raspberry Pi 4', status: 'tested', note: 'Fewer systems run at full speed than on a Pi 5.' },
		],
	},
	{
		title: 'RK3326 handhelds',
		image: 'RK3326 image',
		devices: [
			{ name: 'R36S', status: 'tested', note: 'Needs a file from its original card for the screen.' },
			{ name: 'R36S clones', status: 'tested', note: 'Screens differ from unit to unit, so these need the file from their original card too.' },
			{ name: 'RG351M/V, Odroid Go, RGB10 and others', status: 'unreported' },
		],
	},
	{
		title: 'RK3566 / RK3568 handhelds',
		image: 'RK3566 / RK3568 image',
		devices: [
			{ name: 'MiniLoong Pocket 1', status: 'experimental' },
			{ name: 'RG353, RG503, RG ARC, RGB30, X55 and others', status: 'unreported' },
		],
	},
];
