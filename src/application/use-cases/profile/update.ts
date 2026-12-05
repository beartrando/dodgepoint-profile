import ProfileRepository from "../../../domain/profile/profile.repository";
import ProfileEntity from "../../../domain/profile/profile.entity";
import UserId from "../../../domain/user/value-objects/user-id.vo";
import ProfileNickname from "../../../domain/profile/value-objects/profile-nickname.vo";
import ProfileAvatar from "../../../domain/profile/value-objects/profile-avatar.vo";
import {NotFoundError} from "@shared/errors";

export type UpdateProfileInput = {
    nickname: string;
    avatar: string;
};

export class UpdateUseCase {
    constructor(
        private readonly profileRepository: ProfileRepository,
    ) {
    }

    async execute(userId: UserId, input: UpdateProfileInput): Promise<ProfileEntity> {
        const nickname = new ProfileNickname(input.nickname);
        const avatar = new ProfileAvatar(input.avatar);

        const profile = await this.profileRepository.findByUserId(userId);

        if (!profile) {
            throw new NotFoundError('Profile');
        }

        return this.profileRepository.save(profile.update(nickname, avatar));
    }
}

export default UpdateUseCase;
