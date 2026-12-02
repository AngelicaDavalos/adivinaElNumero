import { Router } from "express";

const router = Router();

const partidas=[
    {
        id:1,
        jugador:"Carlos",
        numeroSecreto:7,
        intentos:0,
        estado:"EN_CURSO",
        ganado:false
    },
    {
        id:2,
        jugador:"Ana",
        numeroSecreto:3,
        intentos:2,
        estado:"FINALIZADA",
        ganado:true
    }
]

let nextId = 3;

router.post("/",(req,res)=>{
    //obtener informacion del body
    const{jugador}=req.body || {};

    const llaves= Object.keys(req.body || {});
    if(llaves.length!==1 || typeof jugador !== "string" || !jugador.trim()){
        return res.status(400).json({mensaje:"Debes enviar unicamente el campo jugador con un nombre valido"});
    }

    const numeroSecreto= Math.floor(Math.random() * 10) + 1;

    const nuevaPartida={
        id:nextId++,
        jugador:jugador.trim(),
        numeroSecreto,
        intentos:0,
        estado:"EN_CURSO",
        ganado:false
    }

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
})

router.get("/",(req,res)=>{
    res.json(partidas);
})

router.post("/:id/adivinar",(req,res)=>{
    //obtener el id de la ruta
    const id= Number(req.params.id);

    if(!Number.isInteger(id) || id<=0){
        return res.status(400).json({mensaje:"El id de la partida debe ser un numero entero valido"});
    }

    const partida= partidas.find(p=>p.id===id);
    if(!partida){
        return res.status(404).json({mensaje:`No se encontro ninguna partida con el id ${id}`});
    }

    if(partida.estado==="FINALIZADA"){
        return res.status(400).json({
            mensaje:"La partida ya esta finalizada y no se permiten mas intentos",
            partida
        });
    }

    //obtener informacion del body
    const{numero}=req.body || {};

    if(typeof numero !== "number" || !Number.isInteger(numero) || numero<1 || numero>10){
        return res.status(400).json({mensaje:"Envia un numero entero entre 1 y 10"});
    }

    partida.intentos += 1;

    if(numero < partida.numeroSecreto){
        return res.json({
            mensaje:"El numero secreto es mayor",
            intentos:partida.intentos,
            estado:partida.estado
        });
    }

    if(numero > partida.numeroSecreto){
        return res.json({
            mensaje:"El numero secreto es menor",
            intentos:partida.intentos,
            estado:partida.estado
        });
    }

    partida.estado="FINALIZADA";
    partida.ganado=true;

    res.json({
        mensaje:"Felicidades adivinaste el numero secreto",
        partida
    });
})

export default router;