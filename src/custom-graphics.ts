/**
 * Custom graphics functions that extend companion-module-utils
 * These are workarounds for issues in the stock package
 */

// Import and re-export all other graphics functions from the stock package
import * as stockGraphics from 'companion-module-utils'

export const bar = stockGraphics.graphics.bar
export const border = stockGraphics.graphics.border
export const circle = stockGraphics.graphics.circle
export const corner = stockGraphics.graphics.corner
export const icon = stockGraphics.graphics.icon
export const rect = stockGraphics.graphics.rect
export const stackImage = stockGraphics.graphics.stackImage
export const parseBase64 = stockGraphics.graphics.parseBase64
export const toPNG64 = stockGraphics.graphics.toPNG64

/**
 * Custom circle function with anti-aliasing and proper positioning
 */
export const customCircle = (options: {
	width?: number
	height?: number
	radius: number
	color: number
	opacity?: number
	offsetX?: number
	offsetY?: number
}): Uint8Array => {
	// Extract RGB components directly from input color (working color format)
	const finalRed = (options.color >> 16) & 0xff
	const finalGreen = (options.color >> 8) & 0xff
	const finalBlue = options.color & 0xff
	const alpha = options.opacity ?? 255

	// Draw circle directly on 72×72 canvas with anti-aliasing
	const width = 72
	const height = 72
	const buffer = Buffer.alloc(width * height * 4)

	// Calculate center position with user offsets
	const userOffsetX = options.offsetX ?? 0
	const userOffsetY = options.offsetY ?? 0
	const centerX = 35.5 + userOffsetX
	const centerY = 35.5 + userOffsetY

	// Clamp radius to prevent clipping beyond canvas
	const maxRadius = Math.min(
		35.5 - Math.abs(userOffsetX), // Prevent clipping horizontally
		35.5 - Math.abs(userOffsetY), // Prevent clipping vertically
	)
	const radius = Math.min(options.radius, Math.max(1, maxRadius))

	// Draw circle with anti-aliasing using 4x oversampling
	const samples = 4 // 4x4 = 16 samples per pixel
	const sampleStep = 1 / samples

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			let coverage = 0

			// Sample multiple points within the pixel
			for (let sy = 0; sy < samples; sy++) {
				for (let sx = 0; sx < samples; sx++) {
					const sampleX = x + (sx + 0.5) * sampleStep
					const sampleY = y + (sy + 0.5) * sampleStep
					const dx = sampleX - centerX
					const dy = sampleY - centerY
					const distance = Math.sqrt(dx * dx + dy * dy)

					if (distance <= radius) {
						coverage++
					}
				}
			}

			// Calculate alpha based on coverage (0-16 samples)
			const pixelAlpha = Math.floor((coverage / (samples * samples)) * alpha)

			if (pixelAlpha > 0) {
				const index = y * width + x
				// Use the working byte order: (opacity, red, green, blue)
				buffer.writeUint8(alpha, index * 4) // Opacity first
				buffer.writeUint8(finalRed, index * 4 + 1) // Red second
				buffer.writeUint8(finalGreen, index * 4 + 2) // Green third
				buffer.writeUint8(finalBlue, index * 4 + 3) // Blue fourth
			}
		}
	}

	return buffer
}

/**
 * Custom rectangle function with center-relative offsets and toPNG64 conversion
 */
export const customRect = (options: {
	width?: number
	height?: number
	rectWidth: number
	rectHeight: number
	color: number
	opacity?: number
	fillColor?: number
	fillOpacity?: number
	strokeWidth?: number
	offsetX?: number
	offsetY?: number
}): Uint8Array => {
	// Extract RGB components directly from input color (working color format)
	const red = (options.color >> 16) & 0xff
	const green = (options.color >> 8) & 0xff
	const blue = options.color & 0xff
	const alpha = options.opacity ?? 255

	// Draw rectangle directly on 72×72 canvas with anti-aliasing
	const width = 72
	const height = 72
	const buffer = Buffer.alloc(width * height * 4)

	// Calculate center position with user offsets
	const userOffsetX = options.offsetX ?? 0
	const userOffsetY = options.offsetY ?? 0
	const centerX = 35.5 + userOffsetX
	const centerY = 35.5 + userOffsetY

	// Calculate rectangle bounds
	const rectWidth = Math.min(options.rectWidth, 72)
	const rectHeight = Math.min(options.rectHeight, 72)
	const halfWidth = rectWidth / 2
	const halfHeight = rectHeight / 2

	// Rectangle bounds relative to center
	const left = centerX - halfWidth
	const right = centerX + halfWidth
	const top = centerY - halfHeight
	const bottom = centerY + halfHeight

	// Stroke width
	const strokeWidth = options.strokeWidth ?? 1

	// Fill color components
	const fillRed = options.fillColor ? (options.fillColor >> 16) & 0xff : red
	const fillGreen = options.fillColor ? (options.fillColor >> 8) & 0xff : green
	const fillBlue = options.fillColor ? options.fillColor & 0xff : blue
	const fillAlpha = options.fillOpacity ?? 0

	// Draw rectangle without anti-aliasing (crisp edges)
	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			// Check if pixel is within rectangle bounds
			if (x >= left && x <= right && y >= top && y <= bottom) {
				// Check if it's border or fill (constant stroke width)
				const isBorder =
					x <= left + strokeWidth || x >= right - strokeWidth || y <= top + strokeWidth || y >= bottom - strokeWidth

				const index = y * width + x

				if (isBorder) {
					// Border pixel - use border color
					buffer.writeUint8(alpha, index * 4)
					buffer.writeUint8(red, index * 4 + 1)
					buffer.writeUint8(green, index * 4 + 2)
					buffer.writeUint8(blue, index * 4 + 3)
				} else if (fillAlpha > 0) {
					// Fill pixel - use fill color
					buffer.writeUint8(fillAlpha, index * 4)
					buffer.writeUint8(fillRed, index * 4 + 1)
					buffer.writeUint8(fillGreen, index * 4 + 2)
					buffer.writeUint8(fillBlue, index * 4 + 3)
				}
			}
		}
	}

	return buffer
}
