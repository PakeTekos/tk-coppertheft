export const VOLTAGE_ANGLES: Record<string, number> = {
    "0": -1.1,
    "100": -0.6,
    "200": -0.18,
    "300": 0.23,
    "400": 0.64,
    "500": 1.08
};

export const VOLTAGE_COLORS: Record<string, number> = {
    "0": 0xFF0000,   // Red
    "100": 0xFF7F00, // Orange
    "200": 0xFFFF00, // Yellow
    "300": 0x00FF00, // Green
    "400": 0x0000FF, // Blue
    "500": 0x9400D3  // Violet
};

export const TOLERANCE: number = 0.15; // Radians (~8.5 degrees)
export const CENTER_X: number = 1920 / 2;
export const CENTER_Y: number = 1080 / 2;
export const NEEDLE_OFFSET_Y: number = 45;
