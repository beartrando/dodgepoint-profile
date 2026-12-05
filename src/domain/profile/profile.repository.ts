import ProfileEntity from "../profile/profile.entity";
import ProfileId from "../profile/value-objects/profile-id.vo";
import UserId from "../user/value-objects/user-id.vo";

export interface ProfileRepository {
    findById(id: ProfileId): Promise<ProfileEntity | null>;

    findByUserId(id: UserId): Promise<ProfileEntity | null>;

    save(user: ProfileEntity): Promise<ProfileEntity>;
}

export default ProfileRepository;
