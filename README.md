# UI Widgets Module

A Companion module that provides UI graphics and widget presets using [companion-module-utils](https://github.com/thedist/companion-module-utils).

## Overview

This module exposes all UI widgets from `companion-module-utils` as Companion presets and feedbacks, allowing you to create rich graphical buttons with bars, meters, icons, shapes, borders, and indicators.

## Features

### Available Widgets

- **Bars**: Vertical and horizontal bars with customizable colors and gradients
- **Meters**: Single-channel and multi-channel meters (2, 4, 8, 16 channels)
- **Icons**: 26 built-in icons including:
  - Directional arrows (up, down, left, right, diagonal)
  - Audio controls (play, pause, stop, record, rewind)
  - Microphones (5 variants)
  - Headsets (4 variants)
  - Power button
- **Shapes**: Circle and rectangle with customizable size, position, and colors
- **Borders**: Top, bottom, left, right, and all sides
- **Indicators**: Flexible boxes with configurable count and positioning

### Key Features

- ✅ **48 Presets** with live graphics previews
- ✅ **Variable Support** - All numeric and color fields support Companion variables
- ✅ **Configurable Canvas Size** - Default 72x72, adjustable in module config
- ✅ **Real-time Rendering** - Graphics update dynamically based on feedback values
- ✅ **Custom Graphics** - Extended functionality beyond stock `companion-module-utils`

## Configuration

The module provides the following configuration options:

- **Default Widget Size**: Default canvas size for widgets (default: 72x72px)
- **Log Level**: Minimum log level (debug, info, warn, error)
- **Auto-generate Widgets**: Automatically generate sample widgets on startup

## Usage

### Presets

All widgets are available as presets with visual previews. Simply drag a preset onto a button to use it. Each preset includes:

- Pre-configured default values
- Live graphics rendering
- Editable parameters via feedbacks

### Feedbacks

Each widget has an advanced feedback that allows you to:

- Customize all widget parameters
- Use Companion variables for dynamic values
- Real-time graphics updates based on feedback state

### Actions

- **Generate Widget**: Programmatically generate widget graphics
- **Set Variable**: Update custom variables
- **Log Message**: Log messages at different levels

### Variables

- `widget_count`: Total number of available widgets
- `widget_categories`: Comma-separated list of widget categories
- `last_widget_buffer`: Size of the last generated widget in bytes
- `variable1/2/3`: Custom variables for user data
- `uptime`: Module uptime in seconds
- `status`: Current module status

## Development

### Prerequisites

- Node.js 22 or later
- npm package manager

### Setup

```bash
# Install dependencies
npm install

# Build the module
npm run build

# Package for distribution
npm run package

# Lint the code
npm run lint

# Format code
npm run format
```

### Project Structure

```
src/
├── main.ts                 # Module entry point
├── config.ts              # Module configuration
├── simple-widgets.ts      # Widget definitions (static, no autogeneration)
├── presets-simple.ts      # Preset and feedback generation
├── actions-simple.ts      # Action definitions
├── variables.ts           # Variable definitions
├── custom-graphics.ts     # Custom graphics functions
└── custom-presets.ts      # Custom preset functions
```

### Building

The module uses TypeScript and builds to CommonJS for Companion compatibility:

```bash
npm run build
```

This compiles TypeScript to the `dist/` directory and copies the manifest.

### Packaging

Create a distributable `.tgz` package:

```bash
npm run package
```

This will create `companion-module-ui-widgets-0.1.0.tgz` that can be installed in Companion.

## Technical Details

### Architecture

This module uses a **simplified static approach** instead of runtime code generation:

1. **Static Widget Definitions** (`simple-widgets.ts`): All widgets are defined in a TypeScript array with their options and metadata
2. **Runtime Resolution** (`presets-simple.ts`): Maps widget definitions to actual graphics functions from `companion-module-utils`
3. **Custom Extensions** (`custom-graphics.ts`, `custom-presets.ts`): Provides additional functionality not in stock utils

### Graphics Functions

The module leverages [companion-module-utils](https://github.com/thedist/companion-module-utils) for:

- **Graphics**: `bar`, `icon`, `border`, `rect`, `circle`, `corner`
- **Presets**: `meter1`, `boxes`
- **Utilities**: Color manipulation, image stacking, PNG encoding

### Custom Implementations

The module extends stock functionality with:

- **Custom Rect**: Working rectangle implementation with proper RGBA color handling
- **Multi-Channel Meters**: 2, 4, 8, and 16 channel variants
- **Flexible Boxes**: Configurable box count and positioning
- **Icon Centering**: Automatic centering and sizing for all icon types

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Credits

Built on top of [companion-module-utils](https://github.com/thedist/companion-module-utils) by thedist.
