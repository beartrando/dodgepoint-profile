import {ValidationError} from "@shared/errors";

export class ProfileNickname {
    static readonly MIN_LENGTH = 3;
    static readonly MAX_LENGTH = 16;

    constructor(public readonly value: string) {
        const nickname = (value ?? "").trim();

        if (nickname.length < ProfileNickname.MIN_LENGTH) {
            throw new ValidationError(`Nickname must be at least ${ProfileNickname.MIN_LENGTH} characters`);
        }

        if (nickname.length > ProfileNickname.MAX_LENGTH) {
            throw new ValidationError(`Nickname must be at most ${ProfileNickname.MAX_LENGTH} characters`);
        }

        if (!/^[a-zA-Z0-9_-]+$/.test(nickname)) {
            throw new ValidationError("Nickname may contain only letters, digits, _ and -");
        }

        this.value = nickname;
    }

    equals(other: ProfileNickname): boolean {
        return this.value === other.value;
    }
}

export default ProfileNickname;
