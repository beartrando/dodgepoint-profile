import * as grpc from '@grpc/grpc-js';
import * as authProto from '../../../contracts/proto/auth';
import * as profileProto from '../../../contracts/proto/profile';
import logger from "@shared/logger";
import GetUseCase from "../../../application/use-cases/profile/get";
import callbackError from "./callback.error";
import AuthService from "../../auth/service";
import AuthHelper from "../helpers/auth.helper";
import GetOrCreateUseCase from "../../../application/use-cases/profile/get-or-create";
import GetByUserUseCase from "../../../application/use-cases/profile/get-by-user";
import ProfileProtoMapper from "../mappers/profile.proto.mapper";
import {NotFoundError} from "@shared/errors";
import ProfileId from "../../../domain/profile/value-objects/profile-id.vo";
import UserId from "../../../domain/user/value-objects/user-id.vo";
import UpdateUseCase from "../../../application/use-cases/profile/update";


export class ProfileHandler {
    constructor(
        private readonly authService: AuthService,
        private readonly getOrCreateUseCase: GetOrCreateUseCase,
        private readonly getByUserUseCase: GetByUserUseCase,
        private readonly getUseCase: GetUseCase,
        private readonly updateUseCase: UpdateUseCase,
    ) {
    }

    async getOrCreate(
        call: grpc.ServerUnaryCall<authProto.UserIdRequest, profileProto.ProfileResponse>,
        callback: grpc.sendUnaryData<profileProto.ProfileResponse>
    ) {
        try {
            const accessToken = AuthHelper.getAccessToken(call);

            const userId = this.authService.verifyAccessToken(accessToken);

            const profile = await this.getOrCreateUseCase.execute(userId);


            const result = profileProto.ProfileResponse.create({profile: ProfileProtoMapper.toProto(profile)});

            callback(null, result);

        } catch (err: any) {
            logger.log(err);
            callbackError(callback, err);
        }
    }

    async update(
        call: grpc.ServerUnaryCall<profileProto.UpdateProfileRequest, profileProto.ProfileResponse>,
        callback: grpc.sendUnaryData<profileProto.ProfileResponse>
    ) {
        try {
            const accessToken = AuthHelper.getAccessToken(call);

            const userId = this.authService.verifyAccessToken(accessToken);

            const {nickname, avatar} = call.request;

            const profile = await this.updateUseCase.execute(userId, {nickname, avatar});

            callback(null, profileProto.ProfileResponse.create({profile: ProfileProtoMapper.toProto(profile)}));
        } catch (err: any) {
            logger.log(err);
            callbackError(callback, err);
        }
    }

    async get(
        call: grpc.ServerUnaryCall<profileProto.ProfileIdRequest, profileProto.ProfileResponse>,
        callback: grpc.sendUnaryData<profileProto.ProfileResponse>
    ) {
        try {
            const {profileId} = call.request;
            // logger.log('getProfileById ' + profileId);

            const profile = await this.getUseCase.execute(new ProfileId(profileId));

            const result = profileProto.ProfileResponse.create({profile: ProfileProtoMapper.toProto(profile)});

            if (!result) {
                throw new NotFoundError('Profile');
            }

            callback(null, result);

        } catch (err: any) {
            logger.log(err);
            callbackError(callback, err);
        }
    }

    async getByUser(
        call: grpc.ServerUnaryCall<authProto.UserIdRequest, profileProto.ProfileResponse>,
        callback: grpc.sendUnaryData<profileProto.ProfileResponse>
    ) {

        try {

            const {userId} = call.request;

            const profile = await this.getByUserUseCase.execute(new UserId(userId));

            const result = profileProto.ProfileResponse.create({profile: ProfileProtoMapper.toProto(profile)});

            if (!result) {
                throw new NotFoundError('Profile');
            }

            callback(null, result);

        } catch (err: any) {
            // logger.log(err);
            callbackError(callback, err);
        }
    }
}

export default ProfileHandler;
