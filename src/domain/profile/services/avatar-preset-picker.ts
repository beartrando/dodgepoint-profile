import ProfileAvatar from "../value-objects/profile-avatar.vo";
import {RandomSource} from "./nickname-generator";

/** Выбирает случайную стандартную аватарку `preset:<1..PRESET_COUNT>`. */
export class AvatarPresetPicker {
    constructor(private readonly random: RandomSource = Math.random) {
    }

    pick(): ProfileAvatar {
        const count = ProfileAvatar.PRESET_COUNT;
        const index = Math.max(Math.min(Math.floor(this.random() * count), count - 1), 0);

        return new ProfileAvatar(`preset:${index + 1}`);
    }
}

export default AvatarPresetPicker;
