import { Controller, Get, Post, Put, Delete, Query, Param, Body, HttpCode, HttpStatus} from '@nestjs/common';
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
    return {id}
}

//POST /profiles
@Post()
create(@Body() createDto: CreateProfileDto){
    return {
        name: createDto.name,
        description: createDto.description
    }
}

//PUT /profiles/:id
@Put(':id')
update(
    @Param('id') id : string, 
    @Body() updateDto: UpdateProfileDto
    ){
    return {
        id: id,
        ...updateDto
    }
}

//DELETE /profiles/:id
@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
delete(@Param('id') id: string){
}




}
