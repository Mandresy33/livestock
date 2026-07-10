import { Controller, Delete, Get, Param, Patch, Post,ParseIntPipe, Body } from '@nestjs/common';
import { ProjectTypesService } from './project-types.service';
import { CreateProjectTypeDto } from './dto/create-project-type.dto';
import { UpdateProjectTypeDto } from './dto/update-project-type.dto';

@Controller('project-types')
export class ProjectTypesController {
  constructor(private readonly projectTypesService: ProjectTypesService) {}

  @Get()
  getProjectTypes(){
    return this.projectTypesService.getProjectTypes();
  }

  @Get(':id')
  getProjectTypeById(@Param('id', ParseIntPipe) id: number) {
    return this.projectTypesService.getProjectTypeById(id);
  }

  @Post()
  createProjectType(@Body() createProjectTypeDto: CreateProjectTypeDto) {
    return this.projectTypesService.createProjectType(createProjectTypeDto);
  }

  @Patch(':id')
  updateProjectType(@Param('id', ParseIntPipe) id: number, @Body() updateProjectTypeDto: UpdateProjectTypeDto) {
    return this.projectTypesService.updateProjectType(id, updateProjectTypeDto);
  }

  @Delete(':id')
  deleteProjectType(@Param('id', ParseIntPipe) id: number) {
    return this.projectTypesService.deleteProjectType(id);
  }
}