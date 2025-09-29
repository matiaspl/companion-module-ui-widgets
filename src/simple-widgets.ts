/**
 * Simplified widget definitions using stock companion-module-utils
 */

export interface SimpleWidget {
	id: string
	name: string
	category: string
	generator: string
	variant?: string
	options: WidgetOption[]
}

export interface WidgetOption {
	id: string
	type: 'number' | 'colorpicker' | 'textinput' | 'dropdown' | 'checkbox'
	label: string
	default: any
	min?: number
	max?: number
	allowVariables?: boolean
	choices?: Array<{ id: string; label: string }>
}

export type WidgetOptionGroup = Record<string, WidgetOption>

export const SIMPLE_WIDGETS: SimpleWidget[] = [
	// Bar widgets
	{
		id: 'bar_vertical',
		name: 'Bar Vertical',
		category: 'Bars',
		generator: 'bar',
		variant: 'vertical',
		options: [
			{ id: 'value', type: 'textinput', label: 'Value', default: '75', allowVariables: true },
			{ id: 'barLength', type: 'textinput', label: 'Bar Length', default: '62', allowVariables: true },
			{ id: 'barWidth', type: 'textinput', label: 'Bar Width', default: '6', allowVariables: true },
			{ id: 'color1', type: 'colorpicker', label: 'Color 1 (0-50%)', default: 65280 },
			{ id: 'color2', type: 'colorpicker', label: 'Color 2 (50-75%)', default: 16776960 },
			{ id: 'color3', type: 'colorpicker', label: 'Color 3 (75-100%)', default: 16711680 },
			{ id: 'backgroundOpacity', type: 'textinput', label: 'Background Opacity', default: '64', allowVariables: true },
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '33', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
			{ id: 'reverse', type: 'checkbox', label: 'Reverse', default: false },
		],
	},
	{
		id: 'bar_horizontal',
		name: 'Bar Horizontal',
		category: 'Bars',
		generator: 'bar',
		variant: 'horizontal',
		options: [
			{ id: 'value', type: 'textinput', label: 'Value', default: '75', allowVariables: true },
			{ id: 'barLength', type: 'textinput', label: 'Bar Length', default: '62', allowVariables: true },
			{ id: 'barWidth', type: 'textinput', label: 'Bar Width', default: '6', allowVariables: true },
			{ id: 'color1', type: 'colorpicker', label: 'Color 1 (0-50%)', default: 65280 },
			{ id: 'color2', type: 'colorpicker', label: 'Color 2 (50-75%)', default: 16776960 },
			{ id: 'color3', type: 'colorpicker', label: 'Color 3 (75-100%)', default: 16711680 },
			{ id: 'backgroundOpacity', type: 'textinput', label: 'Background Opacity', default: '64', allowVariables: true },
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '5', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '33', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
			{ id: 'reverse', type: 'checkbox', label: 'Reverse', default: false },
		],
	},

	// Corner widgets
	{
		id: 'corner_topLeft',
		name: 'Corner Top Left',
		category: 'Corners',
		generator: 'corner',
		variant: 'topLeft',
		options: [
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16711680 },
			{ id: 'size', type: 'textinput', label: 'Size', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
		],
	},
	{
		id: 'corner_topRight',
		name: 'Corner Top Right',
		category: 'Corners',
		generator: 'corner',
		variant: 'topRight',
		options: [
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16711680 },
			{ id: 'size', type: 'textinput', label: 'Size', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
		],
	},
	{
		id: 'corner_bottomLeft',
		name: 'Corner Bottom Left',
		category: 'Corners',
		generator: 'corner',
		variant: 'bottomLeft',
		options: [
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16711680 },
			{ id: 'size', type: 'textinput', label: 'Size', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
		],
	},
	{
		id: 'corner_bottomRight',
		name: 'Corner Bottom Right',
		category: 'Corners',
		generator: 'corner',
		variant: 'bottomRight',
		options: [
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16711680 },
			{ id: 'size', type: 'textinput', label: 'Size', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
		],
	},

	// Arrow/Direction icons
	{
		id: 'icon_directionUp',
		name: 'Arrow Up',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionUp',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionDown',
		name: 'Arrow Down',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionDown',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionLeft',
		name: 'Arrow Left',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionLeft',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionRight',
		name: 'Arrow Right',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionRight',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionUpLeft',
		name: 'Arrow Up Left',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionUpLeft',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionUpRight',
		name: 'Arrow Up Right',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionUpRight',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionDownLeft',
		name: 'Arrow Down Left',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionDownLeft',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_directionDownRight',
		name: 'Arrow Down Right',
		category: 'Icons - Arrows',
		generator: 'icon',
		variant: 'directionDownRight',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Microphone icons (22x30 size)
	{
		id: 'icon_mic1',
		name: 'Microphone 1',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'mic1',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_mic2',
		name: 'Microphone 2',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'mic2',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_mic3',
		name: 'Microphone 3',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'mic3',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_mic4',
		name: 'Microphone 4',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'mic4',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_mic5',
		name: 'Microphone 5',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'mic5',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Headset icons (30x30 size)
	{
		id: 'icon_headset1',
		name: 'Headset 1',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'headset1',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_headset2',
		name: 'Headset 2',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'headset2',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_headset3',
		name: 'Headset 3',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'headset3',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_headset4',
		name: 'Headset 4',
		category: 'Icons - Audio',
		generator: 'icon',
		variant: 'headset4',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Playback control icons (50x50 size)
	{
		id: 'icon_play',
		name: 'Play',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'play',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_pause',
		name: 'Pause',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'pause',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_playPause',
		name: 'Play/Pause',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'playPause',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_stop',
		name: 'Stop',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'stop',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_record',
		name: 'Record',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'record',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_recordRed',
		name: 'Record Red',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'recordRed',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_rewind',
		name: 'Rewind',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'rewind',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	{
		id: 'icon_forward',
		name: 'Forward',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'forward',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},
	{
		id: 'icon_power',
		name: 'Power',
		category: 'Icons - Playback',
		generator: 'icon',
		variant: 'power',
		options: [
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Circle widget
	{
		id: 'circle',
		name: 'Circle',
		category: 'Shapes',
		generator: 'customCircle',
		options: [
			{ id: 'radius', type: 'textinput', label: 'Radius', default: '36', allowVariables: true },
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16777215 },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Rectangle widget with center-relative offsets
	{
		id: 'rectangle',
		name: 'Rectangle',
		category: 'Shapes',
		generator: 'customRect',
		options: [
			{ id: 'rectWidth', type: 'textinput', label: 'Width', default: '50', allowVariables: true },
			{ id: 'rectHeight', type: 'textinput', label: 'Height', default: '30', allowVariables: true },
			{ id: 'color', type: 'colorpicker', label: 'Border Color', default: 16777215 },
			{ id: 'opacity', type: 'textinput', label: 'Border Opacity', default: '255', allowVariables: true },
			{ id: 'fillColor', type: 'colorpicker', label: 'Fill Color', default: 0 },
			{ id: 'fillOpacity', type: 'textinput', label: 'Fill Opacity', default: '0', allowVariables: true },
			{ id: 'strokeWidth', type: 'textinput', label: 'Stroke Width', default: '1', allowVariables: true },
			{ id: 'offsetX', type: 'textinput', label: 'Offset X', default: '0', allowVariables: true },
			{ id: 'offsetY', type: 'textinput', label: 'Offset Y', default: '0', allowVariables: true },
		],
	},

	// Border widget with position selector
	{
		id: 'border',
		name: 'Border',
		category: 'Borders',
		generator: 'border',
		options: [
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'top',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
					{ id: 'border', label: 'All Sides' },
				],
			},
			{ id: 'color', type: 'colorpicker', label: 'Color', default: 16711680 },
			{ id: 'size', type: 'textinput', label: 'Size', default: '5', allowVariables: true },
			{ id: 'opacity', type: 'textinput', label: 'Opacity', default: '255', allowVariables: true },
		],
	},

	// Dynamic meter widget with auto-detection of channels
	{
		id: 'meter',
		name: 'Meter',
		category: 'Meters',
		generator: 'dynamicMeter',
		options: [
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'right',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
				],
			},
			{
				id: 'orientation',
				type: 'dropdown',
				label: 'Orientation',
				default: 'vertical',
				choices: [
					{ id: 'vertical', label: 'Vertical' },
					{ id: 'horizontal', label: 'Horizontal' },
				],
			},
			{ id: 'meter1', type: 'number', label: 'Meter 1', default: 75, min: 0, max: 100, allowVariables: true },
			{
				id: 'meter2',
				type: 'number',
				label: 'Meter 2 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter3',
				type: 'number',
				label: 'Meter 3 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter4',
				type: 'number',
				label: 'Meter 4 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter5',
				type: 'number',
				label: 'Meter 5 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter6',
				type: 'number',
				label: 'Meter 6 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter7',
				type: 'number',
				label: 'Meter 7 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter8',
				type: 'number',
				label: 'Meter 8 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter9',
				type: 'number',
				label: 'Meter 9 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter10',
				type: 'number',
				label: 'Meter 10 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter11',
				type: 'number',
				label: 'Meter 11 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter12',
				type: 'number',
				label: 'Meter 12 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter13',
				type: 'number',
				label: 'Meter 13 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter14',
				type: 'number',
				label: 'Meter 14 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter15',
				type: 'number',
				label: 'Meter 15 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{
				id: 'meter16',
				type: 'number',
				label: 'Meter 16 (Optional)',
				default: '',
				min: 0,
				max: 100,
				allowVariables: true,
			},
			{ id: 'muted', type: 'checkbox', label: 'Muted', default: false },
		],
	},

	// Flexible boxes
	{
		id: 'flexible_boxes_top',
		name: 'Flexible Boxes Top',
		category: 'Boxes',
		generator: 'flexibleBoxes',
		variant: 'top',
		options: [
			{ id: 'totalBoxes', type: 'number', label: 'Total Boxes', default: 5, min: 1, max: 7 },
			{ id: 'enabledBoxes', type: 'number', label: 'Enabled Boxes', default: 3, min: 0, max: 7, allowVariables: true },
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'top',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
				],
			},
			{ id: 'borderColor', type: 'colorpicker', label: 'Border Color', default: 16777215 },
			{ id: 'borderOpacity', type: 'number', label: 'Border Opacity', default: 255, min: 0, max: 255 },
			{ id: 'fillColor', type: 'colorpicker', label: 'Fill Color', default: 0 },
			{ id: 'fillOpacity', type: 'number', label: 'Fill Opacity', default: 0, min: 0, max: 255 },
			{
				id: 'enabledBorderColor',
				type: 'colorpicker',
				label: 'Enabled Border Color',
				default: 65280,
			},
			{ id: 'enabledBorderOpacity', type: 'number', label: 'Enabled Border Opacity', default: 255, min: 0, max: 255 },
			{
				id: 'enabledFillColor',
				type: 'colorpicker',
				label: 'Enabled Fill Color',
				default: 65280,
			},
			{ id: 'enabledFillOpacity', type: 'number', label: 'Enabled Fill Opacity', default: 128, min: 0, max: 255 },
		],
	},
	{
		id: 'flexible_boxes_bottom',
		name: 'Flexible Boxes Bottom',
		category: 'Boxes',
		generator: 'flexibleBoxes',
		variant: 'bottom',
		options: [
			{ id: 'totalBoxes', type: 'number', label: 'Total Boxes', default: 5, min: 1, max: 7 },
			{ id: 'enabledBoxes', type: 'number', label: 'Enabled Boxes', default: 3, min: 0, max: 7, allowVariables: true },
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'bottom',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
				],
			},
			{ id: 'borderColor', type: 'colorpicker', label: 'Border Color', default: 16777215 },
			{ id: 'borderOpacity', type: 'number', label: 'Border Opacity', default: 255, min: 0, max: 255 },
			{ id: 'fillColor', type: 'colorpicker', label: 'Fill Color', default: 0 },
			{ id: 'fillOpacity', type: 'number', label: 'Fill Opacity', default: 0, min: 0, max: 255 },
			{
				id: 'enabledBorderColor',
				type: 'colorpicker',
				label: 'Enabled Border Color',
				default: 65280,
			},
			{ id: 'enabledBorderOpacity', type: 'number', label: 'Enabled Border Opacity', default: 255, min: 0, max: 255 },
			{
				id: 'enabledFillColor',
				type: 'colorpicker',
				label: 'Enabled Fill Color',
				default: 65280,
			},
			{ id: 'enabledFillOpacity', type: 'number', label: 'Enabled Fill Opacity', default: 128, min: 0, max: 255 },
		],
	},
	{
		id: 'flexible_boxes_left',
		name: 'Flexible Boxes Left',
		category: 'Boxes',
		generator: 'flexibleBoxes',
		variant: 'left',
		options: [
			{ id: 'totalBoxes', type: 'number', label: 'Total Boxes', default: 5, min: 1, max: 7 },
			{ id: 'enabledBoxes', type: 'number', label: 'Enabled Boxes', default: 3, min: 0, max: 7, allowVariables: true },
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'left',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
				],
			},
			{ id: 'borderColor', type: 'colorpicker', label: 'Border Color', default: 16777215 },
			{ id: 'borderOpacity', type: 'number', label: 'Border Opacity', default: 255, min: 0, max: 255 },
			{ id: 'fillColor', type: 'colorpicker', label: 'Fill Color', default: 0 },
			{ id: 'fillOpacity', type: 'number', label: 'Fill Opacity', default: 0, min: 0, max: 255 },
			{
				id: 'enabledBorderColor',
				type: 'colorpicker',
				label: 'Enabled Border Color',
				default: 65280,
			},
			{ id: 'enabledBorderOpacity', type: 'number', label: 'Enabled Border Opacity', default: 255, min: 0, max: 255 },
			{
				id: 'enabledFillColor',
				type: 'colorpicker',
				label: 'Enabled Fill Color',
				default: 65280,
			},
			{ id: 'enabledFillOpacity', type: 'number', label: 'Enabled Fill Opacity', default: 128, min: 0, max: 255 },
		],
	},
	{
		id: 'flexible_boxes_right',
		name: 'Flexible Boxes Right',
		category: 'Boxes',
		generator: 'flexibleBoxes',
		variant: 'right',
		options: [
			{ id: 'totalBoxes', type: 'number', label: 'Total Boxes', default: 5, min: 1, max: 7 },
			{ id: 'enabledBoxes', type: 'number', label: 'Enabled Boxes', default: 3, min: 0, max: 7, allowVariables: true },
			{
				id: 'position',
				type: 'dropdown',
				label: 'Position',
				default: 'right',
				choices: [
					{ id: 'top', label: 'Top' },
					{ id: 'bottom', label: 'Bottom' },
					{ id: 'left', label: 'Left' },
					{ id: 'right', label: 'Right' },
				],
			},
			{ id: 'borderColor', type: 'colorpicker', label: 'Border Color', default: 16777215 },
			{ id: 'borderOpacity', type: 'number', label: 'Border Opacity', default: 255, min: 0, max: 255 },
			{ id: 'fillColor', type: 'colorpicker', label: 'Fill Color', default: 0 },
			{ id: 'fillOpacity', type: 'number', label: 'Fill Opacity', default: 0, min: 0, max: 255 },
			{
				id: 'enabledBorderColor',
				type: 'colorpicker',
				label: 'Enabled Border Color',
				default: 65280,
			},
			{ id: 'enabledBorderOpacity', type: 'number', label: 'Enabled Border Opacity', default: 255, min: 0, max: 255 },
			{
				id: 'enabledFillColor',
				type: 'colorpicker',
				label: 'Enabled Fill Color',
				default: 65280,
			},
			{ id: 'enabledFillOpacity', type: 'number', label: 'Enabled Fill Opacity', default: 128, min: 0, max: 255 },
		],
	},
]
