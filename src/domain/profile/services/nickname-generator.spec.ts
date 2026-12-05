import NicknameGenerator, {NICKNAME_ADJECTIVES, NICKNAME_NOUNS} from './nickname-generator';
import ProfileNickname from '../value-objects/profile-nickname.vo';

describe('NicknameGenerator', () => {
    it('builds adjective + noun from the random source', () => {
        const values = [0, 0];
        const generator = new NicknameGenerator(() => values.shift()!);

        expect(generator.generate().value).toBe(`${NICKNAME_ADJECTIVES[0]}${NICKNAME_NOUNS[0]}`);
    });

    it('picks the last items when random is close to 1', () => {
        const generator = new NicknameGenerator(() => 0.999999);

        expect(generator.generate().value).toBe(
            `${NICKNAME_ADJECTIVES[NICKNAME_ADJECTIVES.length - 1]}${NICKNAME_NOUNS[NICKNAME_NOUNS.length - 1]}`,
        );
    });

    it('does not go out of range when random returns 1', () => {
        const generator = new NicknameGenerator(() => 1);

        expect(() => generator.generate()).not.toThrow();
    });

    it('every combination is a valid nickname', () => {
        for (const adjective of NICKNAME_ADJECTIVES) {
            for (const noun of NICKNAME_NOUNS) {
                expect(() => new ProfileNickname(`${adjective}${noun}`)).not.toThrow();
            }
        }
    });

    it('uses Math.random by default', () => {
        expect(new NicknameGenerator().generate()).toBeInstanceOf(ProfileNickname);
    });
});
