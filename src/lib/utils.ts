
/**
 * Utility types and functions for encoding/decoding base64 JSON data for the OBS Todo List Overlay.
 *
 * Provides helpers for serializing and deserializing todo list configuration objects,
 * as well as generating default configurations for the overlay and management UI.
 */


/**
 * Represents a single todo item in the overlay.
 */
export interface TodoItem {
	/** Unique identifier for the todo item */
	id: number;
	/** Task description text */
	text: string;
	/** Completion status */
	completed: boolean;
}


/**
 * Configuration object for the todo overlay.
 * Includes a status string and an array of todo items.
 */
export interface TodoConfig {
	/** Status label for the todo list (e.g., 'active', 'in-progress') */
	status: string;
	/** List of todo items */
	todos: TodoItem[];
}


/**
 * Encode a todo configuration object to a base64 string for use in overlay URLs.
 * @param config The todo configuration object to encode
 * @returns Base64-encoded string representation of the config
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
 * Decode a base64 string from the overlay URL into a todo configuration object.
 * @param encoded Base64-encoded string from the URL
 * @returns Decoded TodoConfig object, or null if decoding fails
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
 * Generate a default todo configuration for initial overlay state or reset.
 * @returns A TodoConfig object with example tasks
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
