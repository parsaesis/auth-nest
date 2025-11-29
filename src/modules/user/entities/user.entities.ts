import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { OTPEntity } from "./otp.entity";

@Entity("user")
export class Userentity {
    @PrimaryGeneratedColumn("increment")
    id: number;

    @Column({ nullable: true})
    first_name: string;

    @Column({ nullable: true})
    last_name: string;

    @Column({ nullable: true})
    email: string;

    @Column({ nullable: true})
    password: string;

    @Column({ nullable: true})
    mobile: string;

    @Column({ nullable: false})
    mobile_verify: boolean;

    @CreateDateColumn()
    created_at: Date;

    @CreateDateColumn()
    updated_at: Date;

    @Column({ nullable: true })
    otpId: number;

    @OneToOne(() => OTPEntity, (otp) => otp.user)
    @JoinColumn({ name: "otpId"})
    otp: OTPEntity;
}
