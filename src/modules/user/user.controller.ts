import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../auth/guards/auth.guard";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { get } from "http";
import type { Request } from "express";
import { UpdateUserDto } from "./dto/update-user.dto";

@Controller("user")
@UseGuards(AuthGuard)
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    create(@Body() createUserDto: CreateUserDto) {
        return this.userService.create(createUserDto);
    }

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get("/profile")
    profile(@Req() request: Request) {
        return request.user;
    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.userService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateuserDto: UpdateUserDto) {
        return this.userService.update(+id, updateuserDto);
    }

    @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}