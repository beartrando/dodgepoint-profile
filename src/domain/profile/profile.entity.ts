import ProfileId from "../profile/value-objects/profile-id.vo";
import ProfileNickname from "./value-objects/profile-nickname.vo";
import ProfileLevel from "./value-objects/profile-level.vo";
import ProfileRating from "./value-objects/profile-rating.vo";
import ProfileExperience from "./value-objects/profile-experience.vo";
import UserId from "../user/value-objects/user-id.vo";
import ProfileAvatar from "./value-objects/profile-avatar.vo";
import NicknameGenerator from "./services/nickname-generator";
import AvatarPresetPicker from "./services/avatar-preset-picker";

type ProfileEntityProps = {
    id?: ProfileId;
    userId: UserId;
    nickname?: ProfileNickname;
    level?: ProfileLevel;
    rating?: ProfileRating;
    experience?: ProfileExperience;
    avatar?: ProfileAvatar;
    createdAt?: Date;
    updatedAt?: Date;
};

export class ProfileEntity {
    constructor(
        readonly id: ProfileId,
        readonly userId: UserId,
        readonly nickname: ProfileNickname,
        readonly level: ProfileLevel,
        readonly rating: ProfileRating,
        readonly experience: ProfileExperience,
        readonly createdAt: Date | null,
        readonly updatedAt: Date | null,
        readonly avatar: ProfileAvatar = ProfileAvatar.empty(),
    ) {
    }

    static create(
        props: ProfileEntityProps,
        nicknameGenerator: NicknameGenerator = new NicknameGenerator(),
        avatarPresetPicker: AvatarPresetPicker = new AvatarPresetPicker(),
    ): ProfileEntity {
        const now = new Date();

        return new ProfileEntity(
            props.id ?? ProfileId.create(),
            props.userId,
            props.nickname ?? nicknameGenerator.generate(),
            props.level ?? new ProfileLevel(1),
            props.rating ?? new ProfileRating(0),
            props.experience ?? new ProfileExperience(0),
            props.createdAt ?? now,
            props.updatedAt ?? now,
            props.avatar ?? avatarPresetPicker.pick(),
        );
    }

    /** Возвращает новый экземпляр с изменёнными ником и аватаркой (сущность неизменяемая). */
    update(nickname: ProfileNickname, avatar: ProfileAvatar): ProfileEntity {
        return new ProfileEntity(
            this.id,
            this.userId,
            nickname,
            this.level,
            this.rating,
            this.experience,
            this.createdAt,
            this.updatedAt,
            avatar,
        );
    }
}

export default ProfileEntity;
