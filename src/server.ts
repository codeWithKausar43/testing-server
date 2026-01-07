import express, {Request, Response} from "express"; 
const app = express(); 
const port = 5000; 

app.use(express.json())


app.get('/', (req:Request, res: Response) => {
  res.send('hobe akdin insha-allah.'); 
})

app.post("/", (req: Request, res: Response) => {
console.log(req.body);

res.status(201).json({
    success: true, 
    messagge: "Api is working now"
})
})

app.listen(port, () => {
  console.log(`I Am Runnin Now ${port}`);
})
