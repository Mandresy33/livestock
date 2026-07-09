import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('project_types')
export class ProjectType {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100, unique: true })
    name: string;
}