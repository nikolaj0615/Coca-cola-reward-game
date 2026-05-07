import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {Codes} from "../../codes/entities/codes.entity";

@Entity('gifts')
export class Gift {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({unique: true})
    name!: string;

    @OneToMany(()=> Codes, (code)=>code.gift)
    codes!: Codes[];
}