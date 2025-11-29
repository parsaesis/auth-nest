import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { updateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UserService {
    create(createUserDto: CreateUserDto) {
        return `this actions adds a new users`;
    }

    findAll() {
        return `this action returns all user`;
    }

    findOne(id: number) {
        return `this action returns a #${id} user`;
    }

    update(id: number, updateUserDto: updateUserDto) {
        return `this action updates a #${id} user`;
    }

    remove(id: number) {
        return `this action removes a #${id} user`;
    }
}