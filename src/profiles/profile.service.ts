import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';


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
    return this.profiles.find( x => x.id === id)
}

create(createDto: CreateProfileDto){
    
    const newProfile = {
        id: randomUUID(),
        ...createDto
    }
    this.profiles.push(newProfile);
    return this.findById(newProfile.id);
    
}





}
