import UserCreatedConsumer from "./user-created";
import {UserObject} from "../../../contracts/proto/auth";
import type GetOrCreateUseCase from "../../../application/use-cases/profile/get-or-create";

jest.mock("@shared/logger", () => ({__esModule: true, default: {log: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn()}}));

describe("UserCreatedConsumer", () => {
    test("обрабатывает пачку по порядку, невалидный id не мешает остальным", async () => {
        const calls: string[] = [];
        const execute = jest.fn(async (userId: {value: string}) => {
            calls.push(userId.value);
        });

        const consumer = new UserCreatedConsumer({execute} as unknown as GetOrCreateUseCase);

        await consumer.execute("topic", 0, [
            UserObject.fromPartial({id: "u1"}),
            UserObject.fromPartial({id: ""}),
            UserObject.fromPartial({id: "u3"}),
        ]);

        expect(calls).toEqual(["u1", "u3"]);
    });
});
