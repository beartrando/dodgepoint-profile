import ProfileRepository from "../../../domain/profile/profile.repository";
import ProfileEntity from "../../../domain/profile/profile.entity";
import ProfileEventsPublisher from "../../ports/profile-events.port";
import UserId from "../../../domain/user/value-objects/user-id.vo";

export class GetOrCreateUseCase {
    constructor(
        private readonly profileRepository: ProfileRepository,
        private readonly profileEvents: ProfileEventsPublisher,
    ) {
    }

    async execute(userId: UserId): Promise<ProfileEntity> {

        const existing = await this.profileRepository.findByUserId(userId);

        if (existing) {
            return existing;
        }

        const profile = ProfileEntity.create({userId});

        await this.profileRepository.save(profile);

        await this.profileEvents.profileCreated(profile);

        return profile;
    }
}


export default GetOrCreateUseCase;
