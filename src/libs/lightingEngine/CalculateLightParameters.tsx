import LightSource from './LightSource'
import LightParameters from './LightingParameters'

/**
 * Calculates the light parameters for the given light sources
 * The original logic is taken from here: https://github.com/fluegelspiel/doorfitter/blob/051b0e52e192737f16cacd2fcb9d5bbdbd969d93/door_backend/door_fitter/static/js/desktop_horizontal_5p.js#L1085
 *
 * @param lightSources The array of lightsources in the user-scenario image
 * @param isWhiteDoor true if the selected visual door is white, false otherwise
 * @returns the Light parameters boost, damp and ambient
 */
export function CalculateLightParameters({ lightSources, isWhiteDoor }: { lightSources: Array<LightSource>, isWhiteDoor: boolean }): LightParameters {

	const lightSourcesLength = lightSources.length
	const lightSourcesSum = lightSources.reduce((a: number, b: LightSource) => a + b.intensity, 0)

	const average = lightSourcesSum / lightSourcesLength

	let boost = -0.5 / Math.log10(lightSourcesLength + 5.5)
	let damp = 0.78

	// Boost should not be to small
	boost = Math.max(boost, -0.6)

	// Boost should not be to high
	boost = Math.min(boost, -0.55)

	const avgoverlen = average / lightSourcesLength;

	if (isWhiteDoor) {

		// Adjust boost & damp
		if (average < 0.4) {
			boost *= 1.4;
			damp *= 0.65;
		}
		else if (avgoverlen > 0.7) {
			boost *= 1.28;
			damp *= 0.88;
		}
		else {
			boost *= 1.7;
			damp *= 0.78;
		}

	} else {

		// Adjust boost
		if (average < 0.4) {
			boost *= 1;
		}
		else if (avgoverlen > 0.7) {
			boost *= 0.85;
		}
		else {
			boost *= 1;
		}
	}

	// Calculate ambient
	let ambient = (1 - damp) * (3 * average)

	// Return results
	return new LightParameters( boost, damp, ambient )
}
