import UpdateUseCase from './update';
import ProfileRepository from '../../../domain/profile/profile.repository';
import ProfileEntity from '../../../domain/profile/profile.entity';
import UserId from '../../../domain/user/value-objects/user-id.vo';
import {NotFoundError, ValidationError} from '@shared/errors';

describe('UpdateUseCase', () => {
    let repository: jest.Mocked<ProfileRepository>;
    let useCase: UpdateUseCase;
    const userId = new UserId('user-1');

    beforeEach(() => {
        repository = {
            findById: jest.fn(),
            findByUserId: jest.fn(),
            save: jest.fn().mockImplementation(async (profile: ProfileEntity) => profile),
        };
        useCase = new UpdateUseCase(repository);
    });

    it('updates nickname and avatar of the current user profile', async () => {
        repository.findByUserId.mockResolvedValue(ProfileEntity.create({userId}));

        const result = await useCase.execute(userId, {nickname: 'NewName', avatar: 'preset:3'});

        expect(repository.findByUserId).toHaveBeenCalledWith(userId);
        expect(repository.save).toHaveBeenCalledTimes(1);
        expect(result.nickname.value).toBe('NewName');
        expect(result.avatar.value).toBe('preset:3');
    });

    it('allows resetting avatar to empty', async () => {
        repository.findByUserId.mockResolvedValue(ProfileEntity.create({userId}));

        const result = await useCase.execute(userId, {nickname: 'NewName', avatar: ''});

        expect(result.avatar.value).toBe('');
    });

    it('throws NotFoundError when profile does not exist', async () => {
        repository.findByUserId.mockResolvedValue(null);

        await expect(useCase.execute(userId, {nickname: 'NewName', avatar: ''})).rejects.toThrow(NotFoundError);
        expect(repository.save).not.toHaveBeenCalled();
    });

    it.each([
        ['invalid nickname', {nickname: 'a', avatar: ''}],
        ['invalid avatar', {nickname: 'NewName', avatar: 'preset:9'}],
    ])('rejects %s without touching the repository', async (_, input) => {
        await expect(useCase.execute(userId, input)).rejects.toThrow(ValidationError);
        expect(repository.findByUserId).not.toHaveBeenCalled();
        expect(repository.save).not.toHaveBeenCalled();
    });
});
