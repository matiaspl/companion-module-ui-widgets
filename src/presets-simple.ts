/**
 * Simplified presets implementation using stock companion-module-utils
 * with custom extensions for enhanced functionality
 */

import { combineRgb } from '@companion-module/base'
import { SIMPLE_WIDGETS } from './simple-widgets.js'
import * as graphics from './custom-graphics.js'
import * as presetsUtil from './custom-presets.js'
import { toPNG64 } from './custom-graphics.js'
import type {
	CompanionAdvancedFeedbackDefinition,
	CompanionButtonPresetDefinition,
	CompanionButtonStyleProps,
	CompanionFeedbackAdvancedEvent,
	CompanionFeedbackContext,
	CompanionOptionValues,
	CompanionPresetDefinitions,
	SomeCompanionFeedbackInputField,
} from '@companion-module/base'
import type { ModuleInstance } from './main.js'

export type WidgetCategory = 'Bars' | 'Icons' | 'Borders' | 'Shapes' | 'Meters' | 'Boxes'

export interface WidgetRegistryEntry {
	id: string
	name: string
	category: WidgetCategory
	generator: string
	variant?: string
	options: WidgetOptionGroup
	feedbackDefaults?: {
		text?: string
		color?: number
		bgcolor?: number
		size?: number
	}
}

export interface WidgetOptionGroup {
	[optionId: string]: WidgetOption
}

export interface WidgetOption {
	id: string
	type: 'number' | 'colorpicker' | 'textinput' | 'dropdown' | 'checkbox'
	label: string
	default: any
	min?: number
	max?: number
	choices?: Array<{ id: string; label: string }>
	allowVariables?: boolean
}

/**
 * Convert simple widget definitions to registry entries
 */
function convertToRegistryEntries(): WidgetRegistryEntry[] {
	return SIMPLE_WIDGETS.map((widget) => ({
		id: widget.id,
		name: widget.name,
		category: widget.category as WidgetCategory,
		generator: widget.generator,
		variant: widget.variant,
		options: widget.options.reduce((acc, opt) => {
			// Use default values as defined in the widget options
			const defaultValue = opt.default

			acc[opt.id] = {
				id: opt.id,
				type: opt.type,
				label: opt.label,
				default: defaultValue,
				min: opt.min,
				max: opt.max,
				choices: opt.choices,
				allowVariables: opt.allowVariables,
			}
			return acc
		}, {} as WidgetOptionGroup),
	}))
}

// Convert simple widgets to registry format
/**
 * Build Companion presets from widget registry
 */
export function buildCompanionPresets(): CompanionPresetDefinitions {
	const presets: CompanionPresetDefinitions = {}

	// Create widget registry
	const widgetRegistry = convertToRegistryEntries()

	for (const entry of widgetRegistry) {
		console.log(`[DEBUG] Building preset for ${entry.id}`)

		// Special handling for meter widget - create presets for different channel counts
		if (entry.id === 'meter') {
			const meterConfigs = [
				{ channels: 1, name: 'Single Channel', options: { meter1: 75 } },
				{ channels: 2, name: '2 Channels', options: { meter1: 75, meter2: 50 } },
				{ channels: 4, name: '4 Channels', options: { meter1: 75, meter2: 50, meter3: 25, meter4: 90 } },
				{
					channels: 8,
					name: '8 Channels',
					options: { meter1: 75, meter2: 50, meter3: 25, meter4: 90, meter5: 60, meter6: 40, meter7: 80, meter8: 30 },
				},
			]

			for (const config of meterConfigs) {
				console.log(`[DEBUG] Building meter preset for ${config.channels} channels`)

				// Generate the widget graphics for the preset
				let presetImage: string | undefined
				try {
					const generator = resolveGenerator(entry.generator, entry.variant)
					if (generator) {
						const defaultOptions = buildDefaultOptions(entry.options)
						const options = {
							...defaultOptions,
							...config.options,
							position: 'right',
							orientation: 'vertical',
							muted: false,
							width: 72,
							height: 72,
						}

						const buffer = generator(options)
						if (buffer && buffer.length > 0) {
							presetImage = toPNG64({ image: buffer, width: 72, height: 72 })
						}
					}
				} catch (error) {
					console.warn(`[WARN] Failed to generate meter preset image for ${config.channels} channels:`, error)
				}

				const style: CompanionButtonStyleProps = {
					text: presetImage ? '' : `Meter ${config.name}`, // Only show text if no image
					size: 12,
					alignment: 'center:bottom',
					pngalignment: 'center:center',
					color: 16777215,
					bgcolor: 0,
					png64: presetImage,
				}

				const preset: CompanionButtonPresetDefinition = {
					type: 'button',
					category: entry.category,
					name: `Meter ${config.name}`,
					style,
					steps: [
						{
							down: [],
							up: [],
						},
					],
					feedbacks: [
						{
							feedbackId: `advanced_${entry.id}`,
							options: {
								...buildDefaultOptions(entry.options),
								...config.options,
								position: 'right',
								orientation: 'vertical',
								muted: false,
							},
							style: {
								text: '', // No text overlay for feedbacks
								size: 12,
								alignment: 'center:bottom',
								pngalignment: 'center:center',
							},
						},
					],
				}

				presets[`meter_${config.channels}ch`] = preset
			}
		} else if (entry.id === 'border') {
			const borderPositions = [
				{ id: 'top', label: 'Top' },
				{ id: 'bottom', label: 'Bottom' },
				{ id: 'left', label: 'Left' },
				{ id: 'right', label: 'Right' },
				{ id: 'border', label: 'All Sides' },
			]

			for (const position of borderPositions) {
				console.log(`[DEBUG] Building border preset for position: ${position.id}`)

				// Generate the widget graphics for the preset
				let presetImage: string | undefined
				try {
					const generator = resolveGenerator(entry.generator, entry.variant)
					if (generator) {
						const defaultOptions = buildDefaultOptions(entry.options)
						const options = {
							...defaultOptions,
							position: position.id,
							width: 72,
							height: 72,
						}

						const buffer = generator(options)
						if (buffer && buffer.length > 0) {
							presetImage = toPNG64({ image: buffer, width: 72, height: 72 })
						}
					}
				} catch (error) {
					console.warn(`[WARN] Failed to generate border preset image for ${position.id}:`, error)
				}

				const style: CompanionButtonStyleProps = {
					text: presetImage ? '' : `Border ${position.label}`, // Only show text if no image
					size: 12,
					alignment: 'center:bottom',
					pngalignment: 'center:center',
					color: 16777215,
					bgcolor: 0,
					png64: presetImage,
				}

				const preset: CompanionButtonPresetDefinition = {
					type: 'button',
					category: entry.category,
					name: `Border ${position.label}`,
					style,
					steps: [
						{
							down: [],
							up: [],
						},
					],
					feedbacks: [
						{
							feedbackId: `advanced_${entry.id}`,
							options: {
								...buildDefaultOptions(entry.options),
								position: position.id,
							},
							style: {
								text: '', // No text overlay for feedbacks
								size: 12,
								alignment: 'center:bottom',
								pngalignment: 'center:center',
							},
						},
					],
				}

				presets[`border_${position.id}`] = preset
			}
		} else {
			// Standard preset generation for non-border widgets
			// Generate the widget graphics for the preset
			let presetImage: string | undefined
			try {
				const generator = resolveGenerator(entry.generator, entry.variant)
				if (generator) {
					const defaultOptions = buildDefaultOptions(entry.options)
					const options = {
						...defaultOptions,
						width: 72,
						height: 72,
					}

					const buffer = generator(options)
					if (buffer && buffer.length > 0) {
						presetImage = toPNG64({ image: buffer, width: 72, height: 72 })
					}
				}
			} catch (error) {
				console.warn(`[WARN] Failed to generate preset image for ${entry.id}:`, error)
			}

			const style: CompanionButtonStyleProps = {
				text: presetImage ? '' : entry.name, // Only show text if no image
				size: 12,
				alignment: 'center:bottom',
				pngalignment: 'center:center',
				color: 16777215,
				bgcolor: 0,
				png64: presetImage,
			}

			const preset: CompanionButtonPresetDefinition = {
				type: 'button',
				category: entry.category,
				name: entry.name,
				style,
				steps: [
					{
						down: [],
						up: [],
					},
				],
				feedbacks: [
					{
						feedbackId: `advanced_${entry.id}`,
						options: buildDefaultOptions(entry.options),
						style: {
							text: '', // No text overlay for feedbacks
							size: 12,
							alignment: 'center:bottom',
							pngalignment: 'center:center',
						},
					},
				],
			}

			presets[entry.id] = preset
		}
	}

	return presets
}

/**
 * Build default options from widget option group
 */
function buildDefaultOptions(options: WidgetOptionGroup): CompanionOptionValues {
	const result: CompanionOptionValues = {}
	for (const [key, option] of Object.entries(options)) {
		result[key] = option.default
	}
	return result
}

/**
 * Build advanced feedback definitions
 */
export function buildAdvancedFeedbacks(): Record<string, CompanionAdvancedFeedbackDefinition> {
	const definitions: Record<string, CompanionAdvancedFeedbackDefinition> = {}

	// Create widget registry
	const widgetRegistry = convertToRegistryEntries()

	for (const entry of widgetRegistry) {
		console.log(`[DEBUG] Building advanced feedback for ${entry.id}`)

		const fields: SomeCompanionFeedbackInputField[] = []

		// Add fields for each option
		for (const [, option] of Object.entries(entry.options)) {
			const field = mapOptionToField(option)
			if (field) {
				fields.push(field)
			}
		}

		const feedback: CompanionAdvancedFeedbackDefinition = {
			type: 'advanced',
			name: entry.name,
			description: `Display ${entry.name} widget`,
			options: fields,
			callback: async (event: CompanionFeedbackAdvancedEvent, context: CompanionFeedbackContext) => {
				console.log(`[DEBUG] Advanced feedback callback for ${entry.id}:`, {
					eventOptions: event.options,
					imageWidth: event.image?.width,
					imageHeight: event.image?.height,
				})

				try {
					// Normalize options with proper bounds checking
					const normalizedOptions = await normalizeWidgetOptionsAsync(event.options, context, entry.options)

					// Add width and height from event.image if available
					if (event.image) {
						normalizedOptions.width = event.image.width
						normalizedOptions.height = event.image.height
					}

					// Resolve the generator function
					const generator = resolveGenerator(entry.generator, entry.variant)
					if (!generator) {
						console.error(`[ERROR] Generator not found: ${entry.generator}`)
						return {}
					}

					console.log(`[DEBUG] resolveGenerator called for ${entry.generator} with options:`, normalizedOptions)

					// Call the generator function
					const buffer = generator(normalizedOptions)
					console.log(`[DEBUG] Graphics function ${entry.generator} returned:`, {
						bufferLength: buffer.length,
						bufferType: typeof buffer,
						firstBytes: Array.from(buffer.slice(0, 10)),
					})

					// Convert buffer to PNG64 for better color format compatibility
					let png64: string | undefined
					if (buffer && buffer.length > 0) {
						try {
							png64 = graphics.toPNG64({ image: buffer, width: 72, height: 72 })
						} catch (error) {
							console.error(`[ERROR] Failed to convert buffer to PNG64 for ${entry.id}:`, error)
						}
					}

					const result = {
						png64: png64,
						imageBuffer: buffer || undefined, // Keep as fallback
					}

					console.log(`[DEBUG] Generated feedback buffer for ${entry.id}:`, {
						bufferLength: buffer?.length,
						bufferType: typeof buffer,
						firstBytes: buffer ? Array.from(buffer.slice(0, 10)) : [],
					})

					console.log(`[DEBUG] Feedback result for ${entry.id}:`, {
						hasImageBuffer: !!result.imageBuffer,
						imageBufferLength: result.imageBuffer?.length,
						hasPng64: !!result.png64,
						png64Length: result.png64?.length,
					})

					return result
				} catch (error) {
					console.error(`[ERROR] Failed to generate feedback for ${entry.id}:`, error)
					return {}
				}
			},
		}

		definitions[`advanced_${entry.id}`] = feedback
	}

	return definitions
}

/**
 * Map widget option to Companion input field
 */
function mapOptionToField(option: WidgetOption): SomeCompanionFeedbackInputField | null {
	const baseField = {
		id: option.id,
		label: option.label,
		default: option.default,
	}

	switch (option.type) {
		case 'number':
			if (option.allowVariables) {
				return {
					...baseField,
					type: 'textinput',
					useVariables: true,
				}
			} else {
				const numberField: any = {
					...baseField,
					type: 'number',
				}
				if (option.min !== undefined) {
					numberField.min = option.min
				}
				if (option.max !== undefined) {
					numberField.max = option.max
				}
				return numberField
			}

		case 'colorpicker':
			if (option.allowVariables) {
				return {
					...baseField,
					type: 'textinput',
					useVariables: true,
				}
			} else {
				return {
					...baseField,
					type: 'colorpicker',
				}
			}

		case 'textinput':
			return {
				...baseField,
				type: 'textinput',
				useVariables: option.allowVariables,
			}

		case 'dropdown':
			return {
				...baseField,
				type: 'dropdown',
				choices: option.choices || [],
			}

		case 'checkbox':
			return {
				...baseField,
				type: 'checkbox',
			}

		default:
			console.warn(`[WARN] Unknown option type: ${option.type}`)
			return null
	}
}

/**
 * Normalize widget options with proper bounds checking
 */
async function normalizeWidgetOptionsAsync(
	options: CompanionOptionValues,
	context: CompanionFeedbackContext,
	widgetOptions: WidgetOptionGroup,
): Promise<CompanionOptionValues> {
	const normalized: CompanionOptionValues = {}

	for (const [key, value] of Object.entries(options)) {
		const optionDef = widgetOptions[key]
		if (!optionDef) {
			normalized[key] = value
			continue
		}

		let processedValue = value

		// Handle variable resolution for text inputs
		if (optionDef.allowVariables && typeof value === 'string') {
			try {
				processedValue = await context.parseVariablesInString(value)
			} catch (error) {
				console.warn(`[WARN] Failed to parse variables in ${key}:`, error)
				processedValue = value
			}
		}

		// Convert to appropriate type
		if (optionDef.type === 'number') {
			const numValue = typeof processedValue === 'string' ? parseFloat(processedValue) : Number(processedValue)
			if (!isNaN(numValue)) {
				// Apply bounds checking
				let clampedValue = numValue
				if (optionDef.min !== undefined) {
					clampedValue = Math.max(clampedValue, optionDef.min)
				}
				if (optionDef.max !== undefined) {
					clampedValue = Math.min(clampedValue, optionDef.max)
				}
				normalized[key] = clampedValue
			} else {
				normalized[key] = optionDef.default
			}
		} else if (
			optionDef.type === 'textinput' &&
			(key === 'size' ||
				key === 'opacity' ||
				key === 'radius' ||
				key === 'offsetX' ||
				key === 'offsetY' ||
				key === 'rectWidth' ||
				key === 'rectHeight' ||
				key === 'fillOpacity' ||
				key === 'strokeWidth' ||
				key === 'value' ||
				key === 'barLength' ||
				key === 'barWidth' ||
				key === 'backgroundOpacity')
		) {
			// Handle textinput fields that should be converted to numbers
			const numValue = typeof processedValue === 'string' ? parseFloat(processedValue) : Number(processedValue)
			if (!isNaN(numValue)) {
				// Apply bounds checking for different field types
				let clampedValue = numValue
				if (key === 'size') {
					clampedValue = Math.max(1, Math.min(clampedValue, 36))
				} else if (key === 'opacity' || key === 'fillOpacity' || key === 'backgroundOpacity') {
					clampedValue = Math.max(0, Math.min(clampedValue, 255))
				} else if (key === 'radius') {
					clampedValue = Math.max(1, Math.min(clampedValue, 36))
				} else if (key === 'offsetX' || key === 'offsetY') {
					// Allow negative offsets but clamp to reasonable range
					clampedValue = Math.max(-72, Math.min(clampedValue, 72))
				} else if (key === 'rectWidth' || key === 'rectHeight') {
					clampedValue = Math.max(1, Math.min(clampedValue, 72))
				} else if (key === 'strokeWidth') {
					clampedValue = Math.max(0, Math.min(clampedValue, 10))
				} else if (key === 'value') {
					clampedValue = Math.max(0, Math.min(clampedValue, 100))
				} else if (key === 'barLength' || key === 'barWidth') {
					clampedValue = Math.max(1, Math.min(clampedValue, 72))
				}
				normalized[key] = clampedValue
			} else {
				normalized[key] = optionDef.default
			}
		} else if (optionDef.type === 'colorpicker') {
			// Handle color values - could be numbers or hex strings
			if (typeof processedValue === 'string' && processedValue.startsWith('#')) {
				normalized[key] = parseInt(processedValue.slice(1), 16)
			} else {
				const numValue = Number(processedValue)
				// Use the number value even if it's 0 (black), only use default if NaN
				normalized[key] = isNaN(numValue) ? optionDef.default : numValue
			}
		} else {
			normalized[key] = processedValue
		}
	}

	console.log(`[DEBUG] Normalized values for ${Object.keys(options)[0]}:`, normalized)

	return normalized
}

/**
 * Resolve generator function from name and variant
 */
function resolveGenerator(generatorName: string, variant?: string): ((options: any) => Uint8Array) | null {
	console.log(`[DEBUG] Resolving generator: ${generatorName}, variant: ${variant}`)

	// Handle custom functions first
	if (generatorName === 'customCircle') {
		return graphics.customCircle
	}
	if (generatorName === 'customRect') {
		return graphics.customRect
	}
	if (generatorName === 'dynamicMeter') {
		return (options: any) => {
			// Ensure width and height are set for dynamicMeter function
			options.width = options.width || 72
			options.height = options.height || 72
			console.log(`[DEBUG] Calling dynamicMeter with options:`, options)
			return presetsUtil.dynamicMeter(options)
		}
	}
	if (generatorName === 'multiMeter') {
		return (options: any) => {
			// Extract channel count from variant (e.g., '2ch' -> 2)
			if (variant) {
				const channelCount = parseInt(variant.replace('ch', ''))
				options.channelCount = channelCount
				console.log(`[DEBUG] Setting channelCount to ${channelCount} for multiMeter variant ${variant}`)
			}
			// Ensure width and height are set for multiMeter function
			options.width = options.width || 72
			options.height = options.height || 72
			return presetsUtil.multiMeter(options)
		}
	}
	if (generatorName === 'flexibleBoxes') {
		return (options: any) => {
			// Ensure width and height are set for flexibleBoxes function
			options.width = options.width || 72
			options.height = options.height || 72
			return presetsUtil.flexibleBoxes(options)
		}
	}

	// Handle stock graphics functions
	if (generatorName in graphics) {
		const func = (graphics as any)[generatorName]
		if (typeof func === 'function') {
			return (options: any) => {
				// Add variant-specific parameters and ensure required params
				if (variant) {
					if (generatorName === 'corner') {
						options.location = variant
					} else if (generatorName === 'bar') {
						options.type = variant
					} else if (generatorName === 'icon') {
						options.type = variant
						// Ensure width and height are set for icon function
						options.width = options.width || 72
						options.height = options.height || 72

						// Calculate center positioning with user offsets
						const userOffsetX = options.offsetX ?? 0
						const userOffsetY = options.offsetY ?? 0

						// Icon sizes from documentation: mic=22x30, headset=30x30, others=50x50
						let iconWidth = 50,
							iconHeight = 50
						if (variant?.includes('mic')) {
							iconWidth = 22
							iconHeight = 30
						} else if (variant?.includes('headset')) {
							iconWidth = 30
							iconHeight = 30
						}

						// Center the icon with user offset
						const centerOffsetX = Math.floor((72 - iconWidth) / 2) + userOffsetX
						const centerOffsetY = Math.floor((72 - iconHeight) / 2) + userOffsetY

						options.offsetX = Math.max(0, Math.min(centerOffsetX, 72 - iconWidth))
						options.offsetY = Math.max(0, Math.min(centerOffsetY, 72 - iconHeight))
					}
				}

				// Transform bar color options to colors array following documentation example
				if (generatorName === 'bar') {
					// Use imported combineRgb for proper color format

					// Extract RGB and use combineRgb like documentation example
					const extractRgb = (color: number) => ({
						r: (color >> 16) & 0xff,
						g: (color >> 8) & 0xff,
						b: color & 0xff,
					})

					const colors = []
					if (options.color1 !== undefined) {
						const rgb1 = extractRgb(options.color1)
						colors.push({
							size: 50,
							color: combineRgb(rgb1.r, rgb1.g, rgb1.b),
							background: combineRgb(rgb1.r, rgb1.g, rgb1.b),
							backgroundOpacity: options.backgroundOpacity ?? 64,
						})
					}
					if (options.color2 !== undefined) {
						const rgb2 = extractRgb(options.color2)
						colors.push({
							size: 25,
							color: combineRgb(rgb2.r, rgb2.g, rgb2.b),
							background: combineRgb(rgb2.r, rgb2.g, rgb2.b),
							backgroundOpacity: options.backgroundOpacity ?? 64,
						})
					}
					if (options.color3 !== undefined) {
						const rgb3 = extractRgb(options.color3)
						colors.push({
							size: 25,
							color: combineRgb(rgb3.r, rgb3.g, rgb3.b),
							background: combineRgb(rgb3.r, rgb3.g, rgb3.b),
							backgroundOpacity: options.backgroundOpacity ?? 64,
						})
					}
					options.colors = colors
				}

				// Transform corner and border colors using combineRgb like documentation example
				if (generatorName === 'corner') {
					// Ensure width and height are set for corner function
					options.width = options.width || 72
					options.height = options.height || 72

					if (options.color !== undefined) {
						// Use imported combineRgb
						const extractRgb = (color: number) => ({
							r: (color >> 16) & 0xff,
							g: (color >> 8) & 0xff,
							b: color & 0xff,
						})

						const rgb = extractRgb(options.color)
						options.color = combineRgb(rgb.r, rgb.g, rgb.b)
					}
				}

				// Transform border colors using combineRgb and handle position parameter
				if (generatorName === 'border') {
					// Use position parameter as type (new refactored border widget)
					if (options.position) {
						options.type = options.position
					}
					// Ensure width and height are set for border function
					options.width = options.width || 72
					options.height = options.height || 72

					if (options.color !== undefined) {
						const extractRgb = (color: number) => ({
							r: (color >> 16) & 0xff,
							g: (color >> 8) & 0xff,
							b: color & 0xff,
						})

						const rgb = extractRgb(options.color)
						options.color = combineRgb(rgb.r, rgb.g, rgb.b)
					}
				}

				return func(options)
			}
		}
	}

	// Handle stock preset functions from companion-module-utils
	try {
		// eslint-disable-next-line @typescript-eslint/no-require-imports
		const utilPresets = require('companion-module-utils/dist/presets')
		if (generatorName in utilPresets) {
			const func = utilPresets[generatorName]
			if (typeof func === 'function') {
				return (options: any) => {
					// Ensure width and height are set for all stock preset functions
					options.width = options.width || 72
					options.height = options.height || 72

					// Add variant-specific parameters
					if (variant) {
						if (generatorName === 'boxes') {
							options.position = variant
						}
					}

					console.log(`[DEBUG] Calling stock preset ${generatorName} with options:`, options)
					return func(options)
				}
			}
		}
	} catch (error) {
		console.warn(`[WARN] Failed to load companion-module-utils presets:`, error)
	}

	// Handle custom preset functions
	if (generatorName in presetsUtil) {
		const func = (presetsUtil as any)[generatorName]
		if (typeof func === 'function') {
			return (options: any) => {
				// Add variant-specific parameters
				if (variant) {
					if (generatorName === 'boxes') {
						options.position = variant
					}
				}
				return func(options)
			}
		}
	}

	console.error(`[ERROR] Generator not found: ${generatorName}`)
	return null
}

/**
 * Update presets for a module instance
 */
export function updatePresets(instance: ModuleInstance): void {
	console.log('[DEBUG] Updating presets...')
	try {
		const presets = buildCompanionPresets()
		instance.setPresetDefinitions(presets)
		console.log(`[DEBUG] Updated ${Object.keys(presets).length} presets`)
	} catch (error) {
		console.error('[ERROR] Failed to update presets:', error)
	}
}

/**
 * Update feedbacks for a module instance
 */
export function updateFeedbacks(instance: ModuleInstance): void {
	console.log('[DEBUG] Updating feedbacks...')
	try {
		const feedbacks = buildAdvancedFeedbacks()
		instance.setFeedbackDefinitions(feedbacks)
		console.log(`[DEBUG] Updated ${Object.keys(feedbacks).length} feedbacks`)
	} catch (error) {
		console.error('[ERROR] Failed to update feedbacks:', error)
	}
}
