import useMeasure from 'react-use-measure'
import { useEffect, useState } from 'react'

/*
 * useMeasure
 *
 * This custom hook is a wrapper around the 'react-use-measure' library's useMeasure hook.
 * It provides a convenient way to measure the dimensions and position of a DOM element.
 *
 * The hook returns two values:
 * 1. A ref function to be attached to the element you want to measure.
 * 2. A bounds object containing the measurements of the element.
 *
 * The bounds object includes properties such as:
 * - width: The width of the element
 * - height: The height of the element
 * - top: The distance from the top of the viewport to the element
 * - left: The distance from the left of the viewport to the element
 * - right: The distance from the right of the viewport to the element
 * - bottom: The distance from the bottom of the viewport to the element
 *
 * This hook is particularly useful for responsive designs, animations, or any scenario
 * where you need to know the exact size and position of an element in your React application.
 *
 * Note: The measurements are updated in real-time as the element's size or position changes.
 */

const UseMeasureExample = () => {
	const [ref, bounds] = useMeasure() // ref is the ref to the element you want to measure
	const [isClient, setIsClient] = useState(false) // isClient is a state to avoid hydration mismatch

	useEffect(() => {
		// useEffect to set isClient to true when the component mounts
		setIsClient(true)
	}, [])

	return (
		<div ref={ref} className="box" style={{ width: '100%', height: '200px', border: '1px solid black' }}>
			<h2>useMeasure Example</h2>
			{isClient && ( // Render the bounds object if isClient is true
				<>
					<p>Width: {bounds.width}px</p>
					<p>Height: {bounds.height}px</p>
					<p>Top: {bounds.top}px</p>
					<p>Left: {bounds.left}px</p>
				</>
			)}
		</div>
	)
}

export default UseMeasureExample

/**
 * useMeasure
 *
 * A custom React hook that wraps the 'react-use-measure' library's useMeasure hook.
 * It provides a simple way to measure the dimensions and position of a DOM element.
 *
 * @returns {[Function, Object]} An array containing:
 *   1. A ref function to attach to the element you want to measure.
 *   2. A bounds object with the element's measurements (width, height, top, left, etc.).
 *
 * Usage:
 * const [ref, bounds] = useMeasure();
 * <div ref={ref}>This element will be measured</div>
 *
 * Note:
 * - The bounds object updates in real-time as the element's size or position changes.
 * - Initial values are zero, so consider using a client-side check to avoid hydration mismatches.
 *
 * For more details: https://www.npmjs.com/package/react-use-measure
 */
