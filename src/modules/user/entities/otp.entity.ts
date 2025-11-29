import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Userentity } from "./user.entities";

@Entity("otp")
export class OTPEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    code: string;

    @Column()
    expires_in: Date;

    @Column()
    userId: number;

    @OneToOne(() => Userentity, (user) => user.otp, { onDelete: "CASCADE"})
    user: Userentity;
}