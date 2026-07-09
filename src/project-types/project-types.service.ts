import { ConflictException, NotFoundException,Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectType } from './entities/project-types.entity';
import { Repository } from 'typeorm';
import { UpdateProjectTypeDto } from './dto/update-project-type.dto';
import { CreateProjectTypeDto } from './dto/create-project-type.dto';
@Injectable()
export class ProjectTypesService {
    constructor(
        @InjectRepository(ProjectType)
        private readonly repo: Repository<ProjectType>,
    ) {}
  getProjectTypes(): Promise<ProjectType[]> {
    return this.repo.find();
  }

  async getProjectTypeById(id: number): Promise<ProjectType> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Project type with ID ${id} not found`);
    }
    return item;
  }

  async createProjectType(dto: CreateProjectTypeDto): Promise<ProjectType> {
    const exists = await this.repo.findOne({ where: { name: dto.name } });
    if (exists) {
      throw new ConflictException(`Project type with name ${dto.name} already exists`);
    }
    const projectType = this.repo.create(dto);
    return this.repo.save(projectType);
  }

  async updateProjectType(id: number, dto: UpdateProjectTypeDto): Promise<ProjectType> {
    const projectType = await this.repo.findOne({ where: { id } });
    if (!projectType) {
      throw new NotFoundException(`Project type with ID ${id} not found`);
    }
    Object.assign(projectType, dto);
    return this.repo.save(projectType);
  }

  async deleteProjectType(id: number): Promise<void> {
    const result = await this.repo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Project type with ID ${id} not found`);
    }
  }
}
