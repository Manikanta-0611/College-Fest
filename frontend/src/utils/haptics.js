/**
 * Website Haptics Utility using Web Vibration API (navigator.vibrate)
 * Replicates Apple Native Haptic Names for mobile devices and touch browsers.
 */

export const triggerHaptic = (pattern) => {
  if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore if prevented by browser policies
    }
  }
};

/**
 * Light Impact (Transient)
 * Apple Name: light or selectionChanged
 * Use Case: Swiping cards, clicking navigation icons, ticking range sliders.
 * Pattern: navigator.vibrate(10)
 */
export const hapticLight = () => triggerHaptic(10);

/**
 * Medium Impact (Transient)
 * Apple Name: medium
 * Use Case: Toggling a switch, opening a drawer or modal popup.
 * Pattern: navigator.vibrate(20)
 */
export const hapticMedium = () => triggerHaptic(20);

/**
 * Heavy Impact (Transient)
 * Apple Name: heavy
 * Use Case: Submitting a form, deleting an item, hitting an error state.
 * Pattern: navigator.vibrate(45)
 */
export const hapticHeavy = () => triggerHaptic(45);

/**
 * Double Tap / Success (Continuous Pattern)
 * Apple Name: success
 * Use Case: Form completed successfully, ticket pass generated.
 * Pattern: navigator.vibrate([30, 40, 30])
 */
export const hapticSuccess = () => triggerHaptic([30, 40, 30]);
