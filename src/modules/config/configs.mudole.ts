import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { Coniguration } from "src/config/config";

@Module({
    imports: [
        ConfigModule.forRoot({
            load: Coniguration,
            isGlobal: true,
        })
    ]
})
export class CustomConfigsModule {}