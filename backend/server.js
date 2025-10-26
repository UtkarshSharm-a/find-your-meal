import express from 'express';
import cors from 'cors';


//api config
const app = express();
const PORT = 3000;

//middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//api routes
app.get('/', (req, res) => {
  res.send('Hello from backend server');
}); 


app.listen(PORT, ()=>{
  console.log(`server is running on port ${PORT}`)
});