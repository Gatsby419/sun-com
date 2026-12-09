import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  health(): { status: "ok"; service: "suncom-api" } {
    return { status: "ok", service: "suncom-api" };
  }
}
