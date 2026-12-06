import ProfileEventsPublisher from "../../application/ports/profile-events.port";
import ProfileEntity from "../../domain/profile/profile.entity";
import JobService from "../job/service";
import ProfileProtoMapper from "../grpc/mappers/profile.proto.mapper";

export class JobProfileEventsPublisher implements ProfileEventsPublisher {
    constructor(
        private readonly jobService: JobService,
        private readonly profileCreatedTopic: string,
    ) {
    }

    async profileCreated(profile: ProfileEntity): Promise<void> {
        await this.jobService.enqueue(this.profileCreatedTopic, ProfileProtoMapper.toProto(profile));
    }
}

export default JobProfileEventsPublisher;
