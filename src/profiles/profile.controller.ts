import { Controller, Get, Post, Put, Delete, Query, Param, Body, HttpCode, HttpStatus, NotFoundException} from '@nestjs/common';
import {ProfileService} from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('profiles')
export class ProfileController {

    constructor(private profileService: ProfileService) {}

// GET /profiles
@Get()
get(){
    return this.profileService.findAll();
}


//GET /profiles/:id
@Get(':id')
getById(@Param('id') id : string){
    return this.profileService.findById(id);
}

//POST /profiles
@Post()
create(@Body() createDto: CreateProfileDto){
    return this.profileService.create(createDto);
}

//PUT /profiles/:id
@Put(':id')
update(
    @Param('id') id : string, 
    @Body() updateDto: UpdateProfileDto
    ){
    return this.profileService.update(id, updateDto);
}

//DELETE /profiles/:id
@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
delete(@Param('id') id: string){
    this.profileService.removeWithFilter(id);
}




}
