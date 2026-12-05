import ProfileNickname from "../value-objects/profile-nickname.vo";

/** Источник случайности: возвращает число в [0, 1). Передаётся снаружи, чтобы домен был детерминирован в тестах. */
export type RandomSource = () => number;

export const NICKNAME_ADJECTIVES = [
    "Swift", "Brave", "Clever", "Lucky", "Silent", "Mighty", "Happy", "Bold",
    "Calm", "Wild", "Sly", "Quick", "Shy", "Fierce", "Noble", "Witty",
    "Sunny", "Frosty", "Rusty", "Golden", "Silver", "Cosmic", "Fuzzy", "Jolly",
] as const;

export const NICKNAME_NOUNS = [
    "Fox", "Wolf", "Bear", "Hawk", "Owl", "Tiger", "Lynx", "Otter",
    "Panda", "Raven", "Shark", "Eagle", "Badger", "Falcon", "Moose", "Gecko",
    "Koala", "Bison", "Cobra", "Viper", "Rhino", "Yak", "Crab", "Squid",
] as const;

/** Генерирует ник вида «прилагательное + существительное», например SwiftFox. */
export class NicknameGenerator {
    constructor(private readonly random: RandomSource = Math.random) {
    }

    generate(): ProfileNickname {
        const adjective = this.pick(NICKNAME_ADJECTIVES);
        const noun = this.pick(NICKNAME_NOUNS);

        return new ProfileNickname(`${adjective}${noun}`);
    }

    private pick<T>(items: readonly T[]): T {
        const index = Math.min(Math.floor(this.random() * items.length), items.length - 1);

        return items[Math.max(index, 0)];
    }
}

export default NicknameGenerator;
