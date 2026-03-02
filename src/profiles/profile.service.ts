import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { profile } from 'console';


@Injectable()
export class ProfileService {
private profiles = [
    {
        id: randomUUID(),
        name: 'Juana Perez',
        description: 'Lorem ipsum 1'
    },
    {
        id: randomUUID(),
        name: 'Roberta Marales',
        description: 'Lorem ipsum 2'
    },
    {
        id: randomUUID(),
        name: 'Pepita Jimenez',
        description: 'Lorem ipsum 3'
    },
    {
        id: randomUUID(),
        name: 'Alberta Gomez',
        description: 'Lorem ipsum 4'
    },
    {
        id: randomUUID(),
        name: 'Fernanda Iglesias',
        description: 'Lorem ipsum 5'
    },
];


findAll(){
    return this.profiles;    
}

findById(id: string){
    const matchingProfile = this.profiles.find( x => x.id === id);
    if(!matchingProfile){
        throw new NotFoundException(`Profile with ID ${id} not found.`);
    }
    return matchingProfile;

}

create(createDto: CreateProfileDto){
    
    const newProfile = {
        id: randomUUID(),
        ...createDto
    }
    this.profiles.push(newProfile);
    return this.findById(newProfile.id);
 
}

update(id: string, updateDto: UpdateProfileDto ){
    const profileToUpdate = this.profiles.find( p => p.id === id);
    if(!profileToUpdate){throw new NotFoundException(`Profile with ID ${id} not found.`);}

    profileToUpdate.name = updateDto.name;
    profileToUpdate.description = updateDto.description

    return profileToUpdate;
}


removeWithFilter(id: string){
    const matchingProfile = this.profiles.find(x => x.id === id);
    if(!matchingProfile){throw new NotFoundException(`Profile with ID ${id} not found.`);}
    this.profiles = this.profiles.filter(x => x.id !== id);
}

/*
 Remove with splice
*/
removeWithSplice(id: string){
    const matchingProfileIdx = this.profiles.findIndex(x => x.id === id);
    if(matchingProfileIdx === -1){
        throw new NotFoundException(`Profile with ID ${id} not found.`);
    }
    this.profiles.splice(matchingProfileIdx, 1);
}




}
