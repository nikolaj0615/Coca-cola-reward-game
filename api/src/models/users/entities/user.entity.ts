import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn , UpdateDateColumn} from 'typeorm';

export enum userRole{
    ADMINISTRATOR = 'administrator',
    ADMIN = 'admin'
}

export enum OnboardingStep{
    PASSWORD = 'password',
    MFA = 'mfa',
    DONE = 'done',
}


@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type:'varchar', nullable: true })
    name!: string | null;

    @Column()
    email!: string;

    @Column()
    password!: string;

    @Column({type:'enum', enum: userRole, default: userRole.ADMINISTRATOR})
    role!: userRole;

    @Column({ type: 'enum', enum: OnboardingStep, default: OnboardingStep.PASSWORD })
    onboardingStep!: OnboardingStep;

    @Column({ default: false })
    isPasswordChanged!: boolean;

    @Column({ type: 'varchar', nullable: true })
    mfaSecret!: string | null;

    @Column({ type: 'varchar', nullable: true })
    mfaTempSecret!: string | null;

    @Column({ default: false })
    isMfaEnabled!: boolean;

    @Column({ default: false })
    isBlocked!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column({ type: 'timestamp', nullable: true })
    lastLoginAt!: Date;

    @Column({ type: 'varchar', nullable: true })
    lastLoginIp!: string | null;



}
