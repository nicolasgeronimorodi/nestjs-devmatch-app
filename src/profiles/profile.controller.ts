import { Controller, Get, Post, Put, Delete, Param, Body, HttpCode, HttpStatus, NotFoundException, ParseUUIDPipe, UseGuards,} from '@nestjs/common';
import {ProfileService} from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfileController {

    constructor(private profileService: ProfileService) {}

// GET /profiles
@Get()
get(){
    return this.profileService.findAll();
}


/*
    TODO: Find a better way of mapping exception types from the service to the corresponding status codes. The NotFoundException does not apply to every kind of Error or Exception from the business layer.
*/
//GET /profiles/:id
@Get(':id')
getById(@Param('id', ParseUUIDPipe) id : UUID){
    try {
        return this.profileService.findById(id);
    }
    catch (error) {
        throw new NotFoundException(error.message);
    }

}

//POST /profiles
@Post()
create(@Body() createDto: CreateProfileDto){
    return this.profileService.create(createDto);
}

//PUT /profiles/:id
@Put(':id')
update(
    @Param('id', ParseUUIDPipe) id : UUID, 
    @Body() updateDto: UpdateProfileDto
    ){
    return this.profileService.update(id, updateDto);
}

//DELETE /profiles/:id
@Delete(':id')
@UseGuards(ProfilesGuard)
@HttpCode(HttpStatus.NO_CONTENT)
delete(@Param('id', ParseUUIDPipe) id: UUID){
    this.profileService.removeWithFilter(id);
}




}
