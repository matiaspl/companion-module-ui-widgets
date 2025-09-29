/**
 * Custom preset functions that extend companion-module-utils
 * These provide additional functionality not available in the stock package
 */

// import * as presets from 'companion-module-utils/dist/presets.js'
import * as graphics from './custom-graphics.js'
import * as stockGraphics from 'companion-module-utils'
import { combineRgb } from '@companion-module/base'

export interface PresetOptionsMultiMeter {
	width: number
	height: number
	channelCount: number
	meter1?: number
	meter2?: number
	meter3?: number
	meter4?: number
	meter5?: number
	meter6?: number
	meter7?: number
	meter8?: number
	meter9?: number
	meter10?: number
	meter11?: number
	meter12?: number
	meter13?: number
	meter14?: number
	meter15?: number
	meter16?: number
	muted?: boolean
}

export interface PresetOptionsFlexibleBoxes {
	width: number
	height: number
	position: 'top' | 'bottom' | 'left' | 'right'
	totalBoxes: number
	enabledBoxes: number
	borderColor: number
	borderOpacity: number
	fillColor: number
	fillOpacity: number
	enabledBorderColor?: number
	enabledBorderOpacity?: number
	enabledFillColor?: number
	enabledFillOpacity?: number
}

export interface PresetOptionsDynamicMeter {
	width: number
	height: number
	position: 'top' | 'bottom' | 'left' | 'right'
	orientation: 'vertical' | 'horizontal'
	muted?: boolean
	meter1?: number | string | null
	meter2?: number | string | null
	meter3?: number | string | null
	meter4?: number | string | null
	meter5?: number | string | null
	meter6?: number | string | null
	meter7?: number | string | null
	meter8?: number | string | null
	meter9?: number | string | null
	meter10?: number | string | null
	meter11?: number | string | null
	meter12?: number | string | null
	meter13?: number | string | null
	meter14?: number | string | null
	meter15?: number | string | null
	meter16?: number | string | null
	[key: string]: any // Allow dynamic access to meter properties
}

/**
 * Dynamic meter function with auto-detection of channels based on non-null values
 * Follows the optional values pattern from companion-module-utils
 */
export const dynamicMeter = (options: PresetOptionsDynamicMeter): Uint8Array => {
	const muted = options.muted !== undefined ? options.muted : false
	const position = options.position || 'right'
	const orientation = options.orientation || 'vertical'

	// Auto-detect active channels by checking which meter values are actually provided
	const activeMeters: Array<{ index: number; value: number }> = []

	// Only check for meter values that are explicitly provided (not empty/undefined/null)
	for (let i = 1; i <= 16; i++) {
		const meterKey = `meter${i}`
		const meterValue = options[meterKey]

		// Only include if the value is provided and is a valid number (not empty string, null, undefined, or NaN)
		if (
			meterValue !== undefined &&
			meterValue !== null &&
			meterValue !== '' &&
			typeof meterValue === 'number' &&
			!isNaN(meterValue)
		) {
			activeMeters.push({ index: i, value: meterValue })
		} else if (typeof meterValue === 'string' && meterValue.trim() !== '') {
			// Handle string numbers (from text inputs)
			const numValue = parseFloat(meterValue.trim())
			if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
				activeMeters.push({ index: i, value: numValue })
			}
		}
	}

	const channelCount = activeMeters.length
	if (channelCount === 0) {
		// Return empty buffer if no active meters
		return new Uint8Array(options.width * options.height * 4)
	}

	console.log(
		`[DEBUG] Dynamic meter: ${channelCount} active channels from provided values, position=${position}, orientation=${orientation}`,
	)
	console.log(`[DEBUG] Active meters:`, activeMeters.map((m) => `meter${m.index}=${m.value}`).join(', '))

	const bars: Uint8Array[] = []

	// Calculate dimensions based on position and orientation
	const margin = 5
	let meterSpacing = Math.max(1, Math.floor(4 / channelCount)) // Reduce spacing for more channels
	let availableWidth: number
	let availableHeight: number
	let barWidth: number
	let barLength: number
	let isVerticalBars: boolean

	// Determine bar orientation based on position and orientation setting
	if (position === 'top' || position === 'bottom') {
		// Meters along top/bottom edge - bars should be vertical regardless of orientation setting
		isVerticalBars = true
		availableWidth = options.width - 2 * margin
		availableHeight = options.height - 2 * margin
		// Account for spacing between meters - ensure we fit in canvas
		const totalSpacing = (channelCount - 1) * meterSpacing
		barWidth = Math.max(2, Math.floor((availableWidth - totalSpacing) / channelCount))
		barLength = availableHeight

		// If still too wide, reduce spacing further
		if (barWidth * channelCount + totalSpacing > availableWidth) {
			meterSpacing = channelCount > 8 ? 0 : 1 // No spacing for >8 channels
			const newTotalSpacing = (channelCount - 1) * meterSpacing
			barWidth = Math.max(1, Math.floor((availableWidth - newTotalSpacing) / channelCount))
		}
	} else {
		// Meters along left/right edge - orientation setting applies
		isVerticalBars = orientation === 'vertical'
		if (isVerticalBars) {
			availableWidth = options.width - 2 * margin
			availableHeight = options.height - 2 * margin
			// Account for spacing between meters - ensure we fit in canvas
			const totalSpacing = (channelCount - 1) * meterSpacing
			barWidth = Math.max(2, Math.floor((availableWidth - totalSpacing) / channelCount))
			barLength = availableHeight

			// If still too wide, reduce spacing further
			if (barWidth * channelCount + totalSpacing > availableWidth) {
				meterSpacing = channelCount > 8 ? 0 : 1 // No spacing for >8 channels
				const newTotalSpacing = (channelCount - 1) * meterSpacing
				barWidth = Math.max(1, Math.floor((availableWidth - newTotalSpacing) / channelCount))
			}
		} else {
			// Horizontal bars
			availableWidth = options.width - 2 * margin
			availableHeight = options.height - 2 * margin
			// Account for spacing between meters - ensure we fit in canvas
			const totalSpacing = (channelCount - 1) * meterSpacing
			barWidth = Math.max(2, Math.floor((availableHeight - totalSpacing) / channelCount))
			barLength = availableWidth

			// If still too tall, reduce spacing further
			if (barWidth * channelCount + totalSpacing > availableHeight) {
				meterSpacing = channelCount > 8 ? 0 : 1 // No spacing for >8 channels
				const newTotalSpacing = (channelCount - 1) * meterSpacing
				barWidth = Math.max(1, Math.floor((availableHeight - newTotalSpacing) / channelCount))
			}
		}
	}

	// Calculate starting position based on meter position
	const totalMeterWidth = barWidth * channelCount + meterSpacing * (channelCount - 1)
	const totalMeterHeight = barWidth * channelCount + meterSpacing * (channelCount - 1)

	let startX: number
	let startY: number

	// Ensure we don't go off-canvas - clamp to available space
	const maxMeterWidth = Math.min(totalMeterWidth, availableWidth)
	const maxMeterHeight = Math.min(totalMeterHeight, availableHeight)

	if (position === 'top') {
		startX = margin + Math.max(0, Math.floor((availableWidth - maxMeterWidth) / 2))
		startY = margin
	} else if (position === 'bottom') {
		startX = margin + Math.max(0, Math.floor((availableWidth - maxMeterWidth) / 2))
		startY = options.height - margin - barLength
	} else if (position === 'left') {
		if (isVerticalBars) {
			startX = margin
			startY = margin
		} else {
			startX = margin
			startY = margin + Math.max(0, Math.floor((availableHeight - maxMeterHeight) / 2))
		}
	} else {
		// right
		if (isVerticalBars) {
			startX = Math.max(margin, options.width - margin - maxMeterWidth)
			startY = margin
		} else {
			startX = options.width - margin - barLength
			startY = margin + Math.max(0, Math.floor((availableHeight - maxMeterHeight) / 2))
		}
	}

	console.log(
		`[DEBUG] Positioning: totalWidth=${totalMeterWidth}, availableWidth=${availableWidth}, startX=${startX}, startY=${startY}`,
	)

	// Generate individual meter bars ONLY for active meters (no backgrounds for unused meters)
	for (let i = 0; i < activeMeters.length; i++) {
		const meter = activeMeters[i]
		const meterValue = Math.max(0, Math.min(100, meter.value)) // Clamp to 0-100

		let offsetX: number
		let offsetY: number

		if (isVerticalBars) {
			offsetX = startX + i * (barWidth + meterSpacing)
			offsetY = startY
		} else {
			offsetX = startX
			offsetY = startY + i * (barWidth + meterSpacing)
		}

		console.log(`[DEBUG] Drawing ONLY meter ${meter.index} at (${offsetX}, ${offsetY}) with value ${meterValue}`)

		// Use the stock bar function but ensure it only draws for this specific meter
		const barGraph = graphics.bar({
			width: options.width,
			height: options.height,
			colors: [
				{
					size: 35,
					color: muted ? combineRgb(0, 128, 128) : combineRgb(0, 128, 0),
					background: muted ? combineRgb(0, 128, 128) : combineRgb(0, 128, 0),
					backgroundOpacity: 32, // Reduce background opacity
				},
				{
					size: 25,
					color: muted ? combineRgb(0, 192, 192) : combineRgb(0, 192, 0),
					background: muted ? combineRgb(0, 192, 192) : combineRgb(0, 192, 0),
					backgroundOpacity: 32,
				},
				{
					size: 25,
					color: muted ? combineRgb(0, 255, 255) : combineRgb(0, 255, 0),
					background: muted ? combineRgb(0, 255, 255) : combineRgb(0, 255, 0),
					backgroundOpacity: 32,
				},
				{
					size: 10,
					color: muted ? combineRgb(255, 255, 116) : combineRgb(255, 255, 0),
					background: muted ? combineRgb(255, 255, 116) : combineRgb(225, 225, 0),
					backgroundOpacity: 32,
				},
				{
					size: 5,
					color: muted ? combineRgb(255, 0, 0) : combineRgb(255, 0, 0),
					background: muted ? combineRgb(255, 0, 0) : combineRgb(255, 0, 0),
					backgroundOpacity: 32,
				},
			],
			opacity: 255,
			offsetX: offsetX,
			offsetY: offsetY,
			barLength: barLength,
			barWidth: barWidth,
			value: meterValue,
			type: isVerticalBars ? 'vertical' : 'horizontal',
		})

		bars.push(barGraph)
	}

	return graphics.stackImage(bars)
}

/**
 * Multi-channel meter function for 2-16 channels (legacy)
 */
export const multiMeter = (options: PresetOptionsMultiMeter): Uint8Array => {
	const muted = options.muted !== undefined ? options.muted : false
	const channelCount = options.channelCount || 1
	const bars: Uint8Array[] = []

	// Calculate dimensions with smaller margins for more space
	const margin = 2
	const availableWidth = options.width - 2 * margin
	const availableHeight = options.height - 2 * margin

	// Calculate bar width and spacing - ensure minimum bar width of 2px
	const minBarWidth = 2
	const maxBarWidth = Math.max(minBarWidth, Math.floor(availableWidth / channelCount) - 1)
	const barWidth = Math.min(maxBarWidth, Math.max(minBarWidth, Math.floor(availableWidth / (channelCount + 1))))

	// Calculate spacing between bars
	const totalBarWidth = barWidth * channelCount
	const remainingSpace = availableWidth - totalBarWidth
	const barSpacing = channelCount > 1 ? Math.floor(remainingSpace / (channelCount + 1)) : 0

	// Calculate starting X position to center the bars
	const totalUsedWidth = totalBarWidth + barSpacing * (channelCount + 1)
	const startX = margin + Math.floor((availableWidth - totalUsedWidth) / 2) + barSpacing

	// Debug logging for 16-channel meters
	if (channelCount >= 16) {
		console.log(`[DEBUG] 16-channel meter layout:`, {
			channelCount,
			availableWidth,
			barWidth,
			barSpacing,
			totalBarWidth,
			totalUsedWidth,
			startX,
		})
	}

	for (let i = 1; i <= channelCount; i++) {
		const meterValue = (options[`meter${i}` as keyof PresetOptionsMultiMeter] as number) || 75

		const barGraph = graphics.bar({
			width: options.width,
			height: options.height,
			colors: [
				{
					size: 35,
					color: muted ? combineRgb(0, 128, 128) : combineRgb(0, 128, 0),
					background: muted ? combineRgb(0, 128, 128) : combineRgb(0, 128, 0),
					backgroundOpacity: 64,
				},
				{
					size: 25,
					color: muted ? combineRgb(0, 192, 192) : combineRgb(0, 192, 0),
					background: muted ? combineRgb(0, 192, 192) : combineRgb(0, 192, 0),
					backgroundOpacity: 64,
				},
				{
					size: 25,
					color: muted ? combineRgb(0, 255, 255) : combineRgb(0, 255, 0),
					background: muted ? combineRgb(0, 255, 255) : combineRgb(0, 255, 0),
					backgroundOpacity: 64,
				},
				{
					size: 10,
					color: muted ? combineRgb(255, 255, 116) : combineRgb(255, 255, 0),
					background: muted ? combineRgb(255, 255, 116) : combineRgb(225, 225, 0),
					backgroundOpacity: 64,
				},
				{
					size: 5,
					color: muted ? combineRgb(255, 0, 0) : combineRgb(255, 0, 0),
					background: muted ? combineRgb(255, 0, 0) : combineRgb(255, 0, 0),
					backgroundOpacity: 64,
				},
			],
			opacity: 255,
			offsetX: startX + (i - 1) * (barWidth + barSpacing),
			offsetY: margin,
			barLength: availableHeight,
			barWidth: barWidth,
			value: meterValue,
			type: 'vertical',
		})

		bars.push(barGraph)
	}

	return graphics.stackImage(bars)
}

/**
 * Flexible boxes function with configurable count and enabled state
 */
export const flexibleBoxes = (options: PresetOptionsFlexibleBoxes): Uint8Array => {
	const totalBoxes = Math.max(1, Math.min(options.totalBoxes, 20)) // Limit to 20 boxes max
	const enabledBoxes = Math.max(0, Math.min(options.enabledBoxes, totalBoxes))
	const boxArray: Uint8Array[] = []

	// Calculate box dimensions and spacing
	const boxSize = 8
	const boxSpacing = 2

	for (let i = 0; i < totalBoxes; i++) {
		const isEnabled = i < enabledBoxes

		// Use enabled colors if provided, otherwise use default colors
		const borderColor = isEnabled ? (options.enabledBorderColor ?? options.borderColor) : options.borderColor
		const borderOpacity = isEnabled ? (options.enabledBorderOpacity ?? options.borderOpacity) : options.borderOpacity
		const fillColor = isEnabled ? (options.enabledFillColor ?? options.fillColor) : options.fillColor
		const fillOpacity = isEnabled ? (options.enabledFillOpacity ?? options.fillOpacity) : options.fillOpacity

		let offsetX = 0
		let offsetY = 0

		if (options.position === 'top' || options.position === 'bottom') {
			// For horizontal layouts, calculate total width needed
			const totalBoxWidth = totalBoxes * boxSize + (totalBoxes - 1) * boxSpacing
			const startX = Math.floor((options.width - totalBoxWidth) / 2)
			offsetX = startX + i * (boxSize + boxSpacing)
			offsetY = options.position === 'top' ? 2 : options.height - boxSize - 2
		} else if (options.position === 'left' || options.position === 'right') {
			// For vertical layouts, calculate total height needed
			const totalBoxHeight = totalBoxes * boxSize + (totalBoxes - 1) * boxSpacing
			const startY = Math.floor((options.height - totalBoxHeight) / 2)
			offsetY = startY + i * (boxSize + boxSpacing)
			offsetX = options.position === 'left' ? 2 : options.width - boxSize - 2
		}

		const box = stockGraphics.graphics.rect({
			width: options.width,
			height: options.height,
			offsetX,
			offsetY,
			color: borderColor,
			opacity: borderOpacity,
			fillColor: fillColor,
			fillOpacity: fillOpacity,
			rectWidth: boxSize,
			rectHeight: boxSize,
			strokeWidth: 1,
		})

		boxArray.push(box)
	}

	return graphics.stackImage(boxArray)
}

/**
 * Enhanced boxes function with position support
 */
export const enhancedBoxes = (options: any & { position?: string }): Uint8Array => {
	// Handle variant parameter - if position is passed as a string, use it
	const position = options.position || 'top'

	// Create default box options if not provided
	const boxOptions = options.boxes || [
		{ borderColor: combineRgb(255, 255, 255), borderOpacity: 255, fillColor: combineRgb(0, 0, 0), fillOpacity: 0 },
		{ borderColor: combineRgb(255, 255, 255), borderOpacity: 255, fillColor: combineRgb(0, 0, 0), fillOpacity: 0 },
		{ borderColor: combineRgb(255, 255, 255), borderOpacity: 255, fillColor: combineRgb(0, 0, 0), fillOpacity: 0 },
		{ borderColor: combineRgb(255, 255, 255), borderOpacity: 255, fillColor: combineRgb(0, 0, 0), fillOpacity: 0 },
	]

	const boxArray: Uint8Array[] = []

	boxOptions.forEach((boxOption: any, index: number) => {
		let offsetX = 0
		let offsetY = 0

		if (position === 'top' || position === 'bottom') {
			offsetY = position === 'top' ? 2 : options.height - 10
			offsetX = (options.width - boxOptions.length * 10) / 2 + index * 10
		}

		if (position === 'left' || position === 'right') {
			offsetX = position === 'left' ? 2 : options.width - 10
			offsetY = (options.height - boxOptions.length * 10) / 2 + index * 10
		}

		const box = stockGraphics.graphics.rect({
			width: options.width,
			height: options.height,
			offsetX,
			offsetY,
			color: boxOption.borderColor,
			opacity: boxOption.borderOpacity,
			fillColor: boxOption.fillColor,
			fillOpacity: boxOption.fillOpacity,
			rectHeight: 8,
			rectWidth: 8,
			strokeWidth: 1,
		})

		boxArray.push(box)
	})

	return graphics.stackImage(boxArray)
}

// Import and re-export all other preset functions from the stock package
import * as stockPresets from 'companion-module-utils'

export const meter1 = stockPresets.presets.meter1
export const boxes = stockPresets.presets.boxes
