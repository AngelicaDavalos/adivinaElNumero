import app from "./app.js";
import"dotenv/config";

//arrancar el servidor 
app.listen(process.env.PORT ,()=>{
    console.log(" El servidor esta corriendo en el puerto 3000")

    
});