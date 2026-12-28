const clients = ["Ali", " Sara", "Ahmed", "Fatima"];
export function GET(){
    return Response.json(clients);
}
export async function POST(request: Request){
    const { name } = await request.json(); //read what the page sent
    clients.push(name)// add it to the list
    return Response.json(clients);//send back to the new list
}

