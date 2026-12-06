import ProfileEntity from "../../domain/profile/profile.entity";

/**
 * События о профилях для других сервисов.
 */
export interface ProfileEventsPublisher {
    profileCreated(profile: ProfileEntity): Promise<void>;
}

export default ProfileEventsPublisher;
