import ProfileNickname from './profile-nickname.vo';
import {ValidationError} from '@shared/errors';

describe('ProfileNickname', () => {
    it.each(['abc', 'SwiftFox', 'a_b-c', 'Player_2024', 'x'.repeat(16)])('accepts %s', (value) => {
        expect(new ProfileNickname(value).value).toBe(value);
    });

    it('trims whitespace', () => {
        expect(new ProfileNickname('  SwiftFox  ').value).toBe('SwiftFox');
    });

    it.each([
        ['too short', 'ab'],
        ['too long', 'x'.repeat(17)],
        ['empty', ''],
        ['space inside', 'Swift Fox'],
        ['cyrillic', 'Лиса'],
        ['special chars', 'fox!'],
    ])('rejects %s', (_, value) => {
        expect(() => new ProfileNickname(value)).toThrow(ValidationError);
    });
});
