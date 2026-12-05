import ProfileEntity from './profile.entity';
import UserId from '../user/value-objects/user-id.vo';
import ProfileNickname from './value-objects/profile-nickname.vo';
import ProfileAvatar from './value-objects/profile-avatar.vo';
import NicknameGenerator from './services/nickname-generator';

describe('ProfileEntity', () => {
    const userId = new UserId('user-1');

    it('create() generates nickname and empty avatar by default', () => {
        const generator = new NicknameGenerator(() => 0);
        const profile = ProfileEntity.create({userId}, generator);

        expect(profile.nickname.value).toBe('SwiftFox');
        expect(profile.avatar.value).toBe('');
    });

    it('update() returns a new entity with nickname and avatar changed', () => {
        const profile = ProfileEntity.create({userId});
        const updated = profile.update(new ProfileNickname('NewName'), new ProfileAvatar('preset:2'));

        expect(updated).not.toBe(profile);
        expect(updated.id).toBe(profile.id);
        expect(updated.userId).toBe(profile.userId);
        expect(updated.level).toBe(profile.level);
        expect(updated.nickname.value).toBe('NewName');
        expect(updated.avatar.value).toBe('preset:2');
        expect(profile.avatar.value).toBe('');
    });
});
