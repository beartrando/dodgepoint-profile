import GetOrCreateUseCase from './get-or-create';
import ProfileRepository from '../../../domain/profile/profile.repository';
import ProfileEntity from '../../../domain/profile/profile.entity';
import ProfileEventsPublisher from '../../ports/profile-events.port';
import UserId from '../../../domain/user/value-objects/user-id.vo';

describe('GetOrCreateUseCase', () => {
    let useCase: GetOrCreateUseCase;
    let mockProfileRepository: jest.Mocked<ProfileRepository>;
    let mockProfileEvents: jest.Mocked<ProfileEventsPublisher>;

    const mockUserId = new UserId('user-123');

    beforeEach(() => {
        mockProfileRepository = {
            findByUserId: jest.fn(),
            save: jest.fn(),
        } as unknown as jest.Mocked<ProfileRepository>;

        mockProfileEvents = {
            profileCreated: jest.fn().mockResolvedValue(undefined),
        };

        useCase = new GetOrCreateUseCase(mockProfileRepository, mockProfileEvents);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should return existing profile when found', async () => {
        const existingProfile = ProfileEntity.create({userId: mockUserId});
        mockProfileRepository.findByUserId.mockResolvedValue(existingProfile);

        const result = await useCase.execute(mockUserId);

        expect(mockProfileRepository.findByUserId).toHaveBeenCalledWith(mockUserId);
        expect(mockProfileRepository.save).not.toHaveBeenCalled();
        expect(mockProfileEvents.profileCreated).not.toHaveBeenCalled();
        expect(result).toBe(existingProfile);
    });

    it('should create new profile when not found', async () => {
        const newProfile = ProfileEntity.create({userId: mockUserId});
        mockProfileRepository.findByUserId.mockResolvedValue(null);
        mockProfileRepository.save.mockImplementation(async (profile) => profile);

        const result = await useCase.execute(mockUserId);

        expect(mockProfileRepository.findByUserId).toHaveBeenCalledWith(mockUserId);
        expect(mockProfileRepository.save).toHaveBeenCalled();
        expect(mockProfileEvents.profileCreated).toHaveBeenCalledWith(result);
        expect(result).toBeInstanceOf(ProfileEntity);
        expect(result.userId).toEqual(mockUserId);
    });
});
