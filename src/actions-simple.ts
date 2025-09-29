import type { ModuleInstance } from './main.js'
import { SIMPLE_WIDGETS } from './simple-widgets.js'
import type { CompanionActionDefinitions } from '@companion-module/base'

export function UpdateActions(self: ModuleInstance): void {
	const definitions: CompanionActionDefinitions = {}

	// Add a simple action for each widget
	for (const widget of SIMPLE_WIDGETS) {
		const actionId = `generate_${widget.id}`
		definitions[actionId] = {
			name: `Generate ${widget.name}`,
			options: [],
			callback: async () => {
				self.log('info', `Generating ${widget.name} widget`)
				// This is a placeholder - in a real implementation, you might want to
				// trigger some kind of widget generation or update variables
				self.setVariableValues({
					status: `Generated ${widget.name}`,
				})
			},
		}
	}

	// Add some utility actions
	definitions['set_variable'] = {
		name: 'Set Variable',
		options: [
			{
				type: 'textinput',
				label: 'Variable Name',
				id: 'variable',
				default: 'variable1',
			},
			{
				type: 'textinput',
				label: 'Value',
				id: 'value',
				default: 'Hello World',
			},
		],
		callback: async (event) => {
			const variable = event.options.variable as string
			const value = event.options.value as string
			self.setVariableValues({
				[variable]: value,
			})
			self.log('info', `Set variable ${variable} to ${value}`)
		},
	}

	definitions['log_message'] = {
		name: 'Log Message',
		options: [
			{
				type: 'textinput',
				label: 'Message',
				id: 'message',
				default: 'Hello from UI Widgets!',
			},
		],
		callback: async (event) => {
			const message = event.options.message as string
			self.log('info', message)
		},
	}

	self.setActionDefinitions(definitions)
}
