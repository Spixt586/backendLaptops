const EXPRESS = require("express");
const APP = EXPRESS();
const PUERTO = 3000;

const LAPTOPS = [
  { id: 1, marca: "Lenovo", procesador: "Intel Core i5-13420H", memoria: "16 GB DDR5", disco: "512 GB NVMe SSD" },
  { id: 2, marca: "Dell", procesador: "Intel Core i7-1355U", memoria: "16 GB LPDDR5", disco: "1 TB NVMe SSD" },
  { id: 3, marca: "HP", procesador: "AMD Ryzen 5 7530U", memoria: "16 GB DDR4", disco: "512 GB SSD" },
  { id: 4, marca: "Apple", procesador: "Apple M3", memoria: "16 GB Unified Memory", disco: "512 GB SSD" },
  { id: 5, marca: "Asus", procesador: "AMD Ryzen 7 7735HS", memoria: "16 GB DDR5", disco: "1 TB NVMe SSD" },
  { id: 6, marca: "Acer", procesador: "Intel Core i5-12450H", memoria: "8 GB DDR4", disco: "512 GB NVMe SSD" },
  { id: 7, marca: "MSI", procesador: "Intel Core i7-13700H", memoria: "32 GB DDR5", disco: "1 TB NVMe SSD" },
  { id: 8, marca: "Lenovo", procesador: "AMD Ryzen 7 7840HS", memoria: "32 GB LPDDR5X", disco: "1 TB NVMe SSD" },
  { id: 9, marca: "Dell", procesador: "Intel Core i5-1335U", memoria: "8 GB DDR4", disco: "256 GB SSD" },
  { id: 10, marca: "HP", procesador: "Intel Core i7-1360P", memoria: "16 GB LPDDR5", disco: "512 GB NVMe SSD" },
  { id: 11, marca: "Apple", procesador: "Apple M3 Pro", memoria: "18 GB Unified Memory", disco: "512 GB SSD" },
  { id: 12, marca: "Asus", procesador: "Intel Core i9-13980HX", memoria: "32 GB DDR5", disco: "2 TB NVMe SSD" },
  { id: 13, marca: "Acer", procesador: "AMD Ryzen 5 5500U", memoria: "8 GB DDR4", disco: "512 GB SSD" },
  { id: 14, marca: "MSI", procesador: "AMD Ryzen 9 7945HX", memoria: "32 GB DDR5", disco: "1 TB NVMe SSD" },
  { id: 15, marca: "Huawei", procesador: "Intel Core i7-13700H", memoria: "16 GB LPDDR5", disco: "1 TB NVMe SSD" },
  { id: 16, marca: "Samsung", procesador: "Intel Core Ultra 7 155H", memoria: "16 GB LPDDR5X", disco: "1 TB NVMe SSD" },
  { id: 17, marca: "LG", procesador: "Intel Core Ultra 5 125H", memoria: "16 GB LPDDR5X", disco: "512 GB NVMe SSD" },
  { id: 18, marca: "Microsoft", procesador: "Snapdragon X Elite", memoria: "16 GB LPDDR5X", disco: "512 GB SSD" }
];

APP.use(EXPRESS.json());

APP.use("/laptops", (req, res, next)=>{
    console.log("Headers: ", req.headers);
    console.log("Body: ", req.body);
    console.log("Primero ingresa a Midleware");
    next();
})

APP.get("/laptops", (req,res)=>{
  req.body = LAPTOPS
  res.json(LAPTOPS);
  console.log(req.body);
})

APP.post("/laptops", (req,res)=>{
  req.body.id = 99;
  LAPTOPS.push(req.body);
  console.log(req.body);
  res.send(req.body);
})

APP.get("/laptops/:id", (req,res)=>{
  const ID = Number(req.params.id);
  let laptop = null;
  for(let i = 0; i < LAPTOPS.length; i++){
    if(LAPTOPS[i].id === ID){
      laptop = LAPTOPS[i];
      break;
    }
  }
 req.body = laptop;
 console.log(req.body);
 res.json(laptop);
});

APP.put("/laptops/:id", (req,res)=>{
  const ID = Number(req.params.id);

  let laptop = null;

  for(let i = 0; i < LAPTOPS.length; i++){
    if(LAPTOPS[i].id === ID){
      LAPTOPS[i].marca = req.body.marca;
      LAPTOPS[i].procesador = req.body.procesador;
      LAPTOPS[i].memoria = req.body.memoria;
      LAPTOPS[i].disco = req.body.disco;

      laptop = LAPTOPS[i];
      break;
    }
  }
console.log("Laptop editada", laptop);
res.send(laptop)
});

APP.delete("/laptops/:id", (req, res)=>{
  const ID = Number(req.params.id);

  let laptops = null;

  for(let i = 0; i < LAPTOPS.length; i++){
    if(LAPTOPS[i].id === ID){
      laptops = LAPTOPS[i];
      LAPTOPS.splice(i,1);
      break;
    }
  }
  res.json(laptops);
  console.log("Laptop eliminada: ");
  console.log(laptops);
});

APP.listen(PUERTO, ()=> {console.log("Servidor listo en el puerto: " + PUERTO)});