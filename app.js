import express, { json } from 'express'
import dotenv from 'dotenv';
import axios from 'axios';
dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;


app.get('/users/:username', async (req, res) => {
  const {username} =  req.params;
  const url = `${process.env.URL}${username}`;
  let response = await axios.get(url);
  res.json(response.data);
  try{
    res.send(response.data);
  } catch (error){
    res.send(error);
  }
});

app.post('/getuser', async(req,res) =>{
  const nome = await req.body.name;
  try{
    const url = `${process.env.URL}${nome}`;
    let response = await axios.get(url);
    res.status(200).send(response.data);
  }catch(error){
    res.status(404).send(error);
  }
  
});



app.listen(port, () => {
  console.log(`Local host no port:${port}`);
});
