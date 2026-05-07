import {Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {Gift} from "../../gifts/entities/gift.entity";

@Entity('codes')
export class Codes {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ unique: true})
    code!: string;

    @Column({default: false})
    isUsed!: boolean;

    @Column({type:'timestamp', nullable: true})
    usedAt!:Date

    @ManyToOne(() => Gift , ({eager:true}))
    gift!: Gift

    @CreateDateColumn({type:'timestamp'})
    createdAt!: Date;
}
