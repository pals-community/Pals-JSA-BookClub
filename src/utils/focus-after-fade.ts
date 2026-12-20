export async function focusAfterFade(
    $fading: HTMLElement,
    $target: HTMLElement,
    $leaving: HTMLElement,
) {
    await Promise.allSettled($fading.getAnimations().map((fade) => fade.finished))
    const focused = document.activeElement
    if (!focused || focused === document.body || $leaving.contains(focused)) {
        $target.focus({ preventScroll: true })
    }
}
