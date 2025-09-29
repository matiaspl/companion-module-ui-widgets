import type { SomeCompanionConfigField } from '@companion-module/base'

export interface ModuleConfig {
	defaultWidgetSize: number
	autoGenerateWidgets: boolean
	logLevel: 'debug' | 'info' | 'warn' | 'error'
}

export function GetConfigFields(): SomeCompanionConfigField[] {
	return [
		{
			type: 'number',
			id: 'defaultWidgetSize',
			label: 'Default Widget Size',
			width: 3,
			min: 16,
			max: 200,
			default: 72,
			tooltip: 'Default size for generated widgets (16-200px)',
		},
		{
			type: 'dropdown',
			id: 'logLevel',
			label: 'Log Level',
			width: 4,
			default: 'info',
			choices: [
				{ id: 'debug', label: 'Debug' },
				{ id: 'info', label: 'Info' },
				{ id: 'warn', label: 'Warning' },
				{ id: 'error', label: 'Error' },
			],
			tooltip: 'Minimum log level to display',
		},
		{
			type: 'checkbox',
			id: 'autoGenerateWidgets',
			label: 'Auto-generate Widgets on Startup',
			width: 4,
			default: false,
			tooltip: 'Automatically generate sample widgets when the module starts',
		},
		{
			type: 'static-text',
			id: 'info',
			width: 12,
			label: 'About UI Widgets',
			value: 'This module provides UI graphics and widget presets for Companion modules using companion-module-utils.',
		},
	]
}
