import type { ModuleInstance } from './main.js'
import { SIMPLE_WIDGETS } from './simple-widgets.js'

export function UpdateVariableDefinitions(self: ModuleInstance): void {
	self.setVariableDefinitions([
		{
			variableId: 'widget_count',
			name: 'Total Available Widgets',
		},
		{
			variableId: 'widget_categories',
			name: 'Widget Categories',
		},
		{
			variableId: 'last_widget_buffer',
			name: 'Last Generated Widget Size (bytes)',
		},
		{
			variableId: 'variable1',
			name: 'Custom Variable 1',
		},
		{
			variableId: 'variable2',
			name: 'Custom Variable 2',
		},
		{
			variableId: 'variable3',
			name: 'Custom Variable 3',
		},
		{
			variableId: 'uptime',
			name: 'Module Uptime (seconds)',
		},
		{
			variableId: 'status',
			name: 'Module Status',
		},
	])

	// Set initial values
	self.setVariableValues({
		widget_count: SIMPLE_WIDGETS.length.toString(),
		widget_categories: Array.from(new Set(SIMPLE_WIDGETS.map((w) => w.category))).join(', '),
		last_widget_buffer: '0',
		variable1: 'Default 1',
		variable2: 'Default 2',
		variable3: 'Default 3',
		uptime: '0',
		status: 'Ready',
	})
}
