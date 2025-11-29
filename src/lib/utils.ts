/**
 * Utility functions for encoding/decoding base64 JSON data
 */

export interface TodoItem {
	id: number;
	text: string;
	completed: boolean;
}

export interface TodoConfig {
	status: string;
	todos: TodoItem[];
}

/**
 * Encode a configuration object to base64 string
 */
export function encodeConfig(config: TodoConfig): string {
	try {
		const jsonString = JSON.stringify(config);
		return btoa(jsonString);
	} catch (error) {
		console.error('Failed to encode config:', error);
		return '';
	}
}

/**
 * Decode a base64 string to configuration object
 */
export function decodeConfig(encoded: string): TodoConfig | null {
	try {
		const jsonString = atob(encoded);
		return JSON.parse(jsonString) as TodoConfig;
	} catch (error) {
		console.error('Failed to decode config:', error);
		return null;
	}
}

/**
 * Create a default/empty todo configuration
 */
export function getDefaultConfig(): TodoConfig {
	return {
		status: 'active',
		todos: [
			{ id: 1, text: 'Example task 1', completed: false },
			{ id: 2, text: 'Example task 2', completed: true }
		]
	};
}
