import React, { useEffect, useState } from 'react'

/**
 * useWindowSize Hook
 *
 * A custom React hook that tracks the dimensions of the browser window.
 * It updates the width and height values in real-time when the window resizes.
 *
 * @returns {Object} An object containing:
 *   - width: The current width of the viewport.
 *   - height: The current height of the viewport.
 *
 * Usage:
 * const { width, height } = useWindowSize();
 *
 * Features:
 * - Initializes with default values (0, 0) to avoid undefined errors.
 * - Uses an event listener to update dimensions when the window resizes.
 * - Cleans up the event listener on unmount to prevent memory leaks.
 */
export default function useWindowSize() {
	const [dimension, setDimension] = useState({ width: 0, height: 0 }) // State to store the window dimensions

	// Function to update the dimension state with the current window size
	const resize = () => {
		const { innerWidth, innerHeight } = window
		setDimension({
			width: innerWidth,
			height: innerHeight,
		})
	}

	useEffect(() => {
		resize() // Set initial dimensions when the component mounts

		// Add event listener to track window resize
		window.addEventListener('resize', resize)

		// Cleanup: Remove event listener on unmount to prevent memory leaks
		return () => window.removeEventListener('resize', resize)
	}, [])

	return dimension // Return the current width and height of the window
}
