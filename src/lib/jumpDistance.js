// Convert the entered measurement first. Round only the other person's step count.
export function jumpDistance(mySize, friendSize, steps, source) {
    if (![mySize, friendSize].every((size) => size >= 30 && size <= 50) ||
        !(steps > 0 && steps <= 99)) return null;

    const half = (value) => Math.round(value * 2) / 2;
    const sourceSize = source === 'my' ? mySize : friendSize;
    const metres = steps * sourceSize * 0.00666;
    return {
        metres,
        otherSteps: half(steps * sourceSize / (source === 'my' ? friendSize : mySize)),
        tiles: half(metres / 0.3),
        bags: half(metres / 0.05715)
    };
}
