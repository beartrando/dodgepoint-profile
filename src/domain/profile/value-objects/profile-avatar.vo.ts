import {ValidationError} from "@shared/errors";

/**
 * Аватарка профиля:
 * - ""                 — по умолчанию (нет аватарки);
 * - "preset:<1..4>"    — одна из предустановленных иконок;
 * - "gravatar:<sha256>" — Gravatar по sha256-хешу email (hex, 64 символа).
 */
export class ProfileAvatar {
    static readonly PRESET_COUNT = 4;

    private static readonly PRESET_PATTERN = new RegExp(`^preset:[1-${ProfileAvatar.PRESET_COUNT}]$`);
    private static readonly GRAVATAR_PATTERN = /^gravatar:[0-9a-f]{64}$/;

    constructor(public readonly value: string) {
        const avatar = (value ?? "").trim();

        if (
            avatar !== ""
            && !ProfileAvatar.PRESET_PATTERN.test(avatar)
            && !ProfileAvatar.GRAVATAR_PATTERN.test(avatar)
        ) {
            throw new ValidationError(
                `Avatar must be empty, preset:<1..${ProfileAvatar.PRESET_COUNT}> or gravatar:<sha256>`,
            );
        }

        this.value = avatar;
    }

    static empty(): ProfileAvatar {
        return new ProfileAvatar("");
    }

    equals(other: ProfileAvatar): boolean {
        return this.value === other.value;
    }
}

export default ProfileAvatar;
