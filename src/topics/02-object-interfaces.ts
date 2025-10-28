//let skills = ['Bash','Counter','Healin'];
//let skills = ['Bash','Counter','Healin',true,123];
let skills: string[]  = ['Bash','Counter','Healin'];


interface Character{//ayudan a los objetos literales como queremos que luscan u otro tipo de objetos 
                    //tipar los objetos literales
    name: string;
    hp: number;
    skills: string [];
    hometown?:string
    //hometown:string | boolean
}

const strider:Character={
    name:'Strider',
    hp:100,
    skills: ['Bash','Counter'],
}

strider.hometown='Rivendell';

console.table(strider);





//export{};