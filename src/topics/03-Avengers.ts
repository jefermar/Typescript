//let skills = ['Bash','Counter','Healin'];
//let skills = ['Bash','Counter','Healin',true,123];
let skills: string[]  = ['Fuerza','Tecnologia','Agilidad','Estrategia','Combate','Resistencia','Vuelo'];


interface Character{//ayudan a los objetos literales como queremos que luscan u otro tipo de objetos 
                    //tipar los objetos literales
    name: string;
    hp: number;
    skills: string [];
    race?: 'Humano' | 'Dios Asgardiano' | 'Alien' | 'Otro';
    //race:string | boolean
    intelligence: number; // Nivel de estrategia o conocimiento
    speed: number;
}
//heroe 1
const spiderman:Character={
    name:'Spiderman',
    hp:100,
    skills: ['Fuerza','Agilidad','Resistencia', 'Combate'],
    intelligence: 90,
    speed: 85,
}

spiderman.race='Humano';

console.table(spiderman);

//heroe 2
const ironMan:Character={
    name:'Ironman',
    hp:100,
    skills: ['Estrategia','Tecnologia','Vuelo', 'Combate'],
    intelligence: 95,
    speed: 75,
}

ironMan.race='Humano';

console.table(ironMan);

//heroe 3
const capAmerica:Character={
    name:'Capitan America',
    hp:100,
    skills: ['Fuerza','Estrategia','Resistencia', 'Combate'],
    intelligence: 80,
    speed: 70,
}

capAmerica.race='Humano';

console.table(capAmerica);

//heroe 4
const thor:Character={
    name:'Thor Hijo de Odin',
    hp:500,
    skills: ['Fuerza','Estrategia','Resistencia', 'Combate'],
    intelligence: 70,
    speed: 60,
}

thor.race='Dios Asgardiano';

console.table(thor);

const heroes: Character[] = [spiderman, ironMan, capAmerica, thor];
console.table(heroes);





//export{};