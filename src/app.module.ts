import { Module } from '@nestjs/common';
import { CustomConfigsModule } from './modules/config/configs.mudole';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeORMDBConfig } from './config/typeORM.cinfig';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    CustomConfigsModule,
    TypeOrmModule.forRootAsync({
      useClass: TypeORMDBConfig,
      inject: [TypeORMDBConfig]
    }),
    UserModule,
    AuthModule,
    JwtModule
  ],
  controllers: [],
  providers: [TypeORMDBConfig],
})

export class AppModule { }