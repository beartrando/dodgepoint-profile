import AvatarPresetPicker from './avatar-preset-picker';

describe('AvatarPresetPicker', () => {
    it.each([
        [0, 'preset:1'],
        [0.3, 'preset:2'],
        [0.6, 'preset:3'],
        [0.999999, 'preset:4'],
        [1, 'preset:4'],
    ])('random %s -> %s', (random, expected) => {
        expect(new AvatarPresetPicker(() => random).pick().value).toBe(expected);
    });

    it('uses Math.random by default and returns a valid preset', () => {
        expect(new AvatarPresetPicker().pick().value).toMatch(/^preset:[1-4]$/);
    });
});
