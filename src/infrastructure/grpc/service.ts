import GrpcServer from "@shared/grpc-server";
import * as healthProto from '../../contracts/proto/common/health';
import * as profileProto from '../../contracts/proto/profile';
import ProfileHandler from "./handlers/profile.handler";
import HealthHandler from "./handlers/health.handler";

export class GrpcService extends GrpcServer {
    constructor(
        port: number,
        profileHandler: ProfileHandler,
        healthHandler: HealthHandler,
    ) {
        super({port});

        this.register(profileProto.ProfileService, {
            getOrCreate: profileHandler.getOrCreate.bind(profileHandler),
            get: profileHandler.get.bind(profileHandler),
            getByUser: profileHandler.getByUser.bind(profileHandler),
            update: profileHandler.update.bind(profileHandler),
        });

        this.register(healthProto.HealthService, {
            check: healthHandler.check.bind(healthHandler),
            status: healthHandler.status.bind(healthHandler),
            livez: healthHandler.livez.bind(healthHandler),
            readyz: healthHandler.readyz.bind(healthHandler),
        });
    }
}

export default GrpcService;
