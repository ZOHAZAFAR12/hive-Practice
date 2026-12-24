let myName:string ="Zoha";
let age:number=23;

console.log(myName);

interface User {
    name:string;
    age:number;
}
let user:User={
    name:"Ali",
    age:25,
};

console.log(user.name);

interface Client{
    id: number;
    name: string;
    isActive: boolean;
}
let client:Client={
    id: 3,
    name: 'Ilsa',
    isActive: true,
}
console.log(client.name);

function greet(name: string){
    return "Hello "+name;

}
console.log(greet("Zoha"));


function describeClient(client: Client):string{
    if(client.isActive){
        return client.name+ " is Active";
    }
    else{
        return client.name+ " is inactive";
    }
}
console.log(describeClient(client));
