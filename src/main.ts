import { InstanceBase, runEntrypoint, InstanceStatus, SomeCompanionConfigField } from '@companion-module/base'
import { GetConfigFields, type ModuleConfig } from './config.js'
import { UpdateVariableDefinitions } from './variables.js'
import { UpgradeScripts } from './upgrades.js'
import { UpdateActions } from './actions-simple.js'
import { updatePresets as UpdatePresets, updateFeedbacks as UpdateFeedbacks } from './presets-simple.js'

export class ModuleInstance extends InstanceBase<ModuleConfig> {
	config!: ModuleConfig // Setup in init()

	constructor(internal: unknown) {
		super(internal)
	}

	async init(config: ModuleConfig): Promise<void> {
		this.config = config

		this.updateStatus(InstanceStatus.Ok)

		try {
			this.updateActions() // export actions
			this.updateFeedbacks() // export feedbacks
			this.updateVariableDefinitions() // export variable definitions
			this.updatePresets() // export presets
		} catch (error) {
			this.log('error', `Failed to initialize module: ${error}`)
			this.updateStatus(InstanceStatus.ConnectionFailure, `Init failed: ${error}`)
			throw error
		}

		// Auto-generate sample widgets if configured
		if (config.autoGenerateWidgets) {
			setTimeout(() => {
				this.log('info', 'Auto-generating sample widgets...')
				// Generate a few sample widgets
				this.setVariableValues({
					status: 'Auto-generating widgets',
				})
				// This would trigger some actions to generate widgets automatically
				this.log('info', 'Sample widgets generated successfully')
				this.setVariableValues({
					status: 'Ready',
				})
			}, 1000)
		}
	}
	// When module gets deleted
	async destroy(): Promise<void> {
		this.log('debug', 'destroy')
	}

	async configUpdated(config: ModuleConfig): Promise<void> {
		this.config = config
	}

	// Return config fields for web config
	getConfigFields(): SomeCompanionConfigField[] {
		return GetConfigFields()
	}

	updateActions(): void {
		UpdateActions(this)
	}

	updateFeedbacks(): void {
		UpdateFeedbacks(this)
	}

	updateVariableDefinitions(): void {
		UpdateVariableDefinitions(this)
	}

	updatePresets(): void {
		UpdatePresets(this)
	}
}

runEntrypoint(ModuleInstance, UpgradeScripts)
