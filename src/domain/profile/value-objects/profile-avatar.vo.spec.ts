import ProfileAvatar from './profile-avatar.vo';
import {ValidationError} from '@shared/errors';

const hash = 'a'.repeat(64);

describe('ProfileAvatar', () => {
    it.each(['', 'preset:1', 'preset:4', `gravatar:${hash}`])('accepts "%s"', (value) => {
        expect(new ProfileAvatar(value).value).toBe(value);
    });

    it('empty() returns empty avatar', () => {
        expect(ProfileAvatar.empty().value).toBe('');
    });

    it.each([
        'preset:0',
        'preset:5',
        'preset:',
        'gravatar',
        'gravatar:',
        `gravatar:${'a'.repeat(63)}`,
        `gravatar:${'A'.repeat(64)}`,
        'gravatar:user@example.com',
        'http://example.com/a.png',
    ])('rejects "%s"', (value) => {
        expect(() => new ProfileAvatar(value)).toThrow(ValidationError);
    });
});
