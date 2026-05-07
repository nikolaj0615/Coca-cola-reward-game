import {Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn} from "typeorm";
import {Codes} from "../../codes/entities/codes.entity";

@Entity('clients')
export class Client {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    fullName!: string;

    @Column()
    phone!: string;

    @Column()
    documentNumber!: string;

    @Column()
    city!: string;

    @Column()
    address!: string;

    @Column()
    postalCode!: string;

    @Column({type:'varchar'})
    code!: string;

    @Column({type:'timestamp', nullable:true})
    termsAcceptedAt!: Date;

    @Column({type:'timestamp', nullable:true})
    dataConfirmedAt!: Date;

    @Column({ nullable: true })
    confirmationImageUrl!: string;

    @OneToOne(() => Codes, { eager: true })
    @JoinColumn()
    codeEntity!: Codes;

    @CreateDateColumn()
    createdAt!: Date;


}