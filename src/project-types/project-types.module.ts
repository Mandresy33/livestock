import { Module } from '@nestjs/common';
import { ProjectTypesController } from './project-types.controller';
import { ProjectTypesService } from './project-types.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectType } from './entities/project-types.entity';
@Module({
  controllers: [ProjectTypesController],
  providers: [ProjectTypesService],
  exports: [ProjectTypesService],
  imports: [TypeOrmModule.forFeature([ProjectType])],
})
export class ProjectTypesModule {}
