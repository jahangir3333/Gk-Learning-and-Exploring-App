import express from 'express'
import { connection } from './Connect.js'
import cors from 'cors'
const app= express()

app.use(express.json())//To handle Json data...
app.use(express.urlencoded({extended:true}))//For Form Data..
app.use(cors({origin:'http://127.0.0.1:3000'}))

app.post('/store-keywords',(req,res)=>{
    let incomingdata=req.body;
    let query='INSERT INTO gk_learning(keyword, chapter, topic, sub_topic, sub_topic_points, gk_hindi_translation, some_useful_links) VALUES(?,?,?,?,?,?,?)'
    connection.query(query,[incomingdata.keyword, incomingdata.chapter, incomingdata.topic, incomingdata.sub_topic, incomingdata.sub_topic_points,incomingdata.gk_hindi_keywords,incomingdata.some_useful_links], (err, result)=>{
        if(err) res.json(err)
        else{
            res.json({message:'data Saved', status:'ok'})
        }
    })

})


app.get('/get-gk', (req, res)=>{
    let query='SELECT * FROM gk_learning'
    connection.query(query, (err, result)=>{
        if(err) res.json(err)
        else{
            res.json({message:'gk keywords fetched', data:result, status:'ok'})
       }
    })
})

app.post('/delete-record', (req,res)=>{
    let query='delete from gk_learning where id=?';
    connection.query(query,[req.body.rid], (err, result)=>{
        if(err) res.json(err)
        else{
            res.json({message:'Record Deleted', status:'ok'})
        }
    })
})

app.post('/get-gk-by-id', (req, res)=>{
    let rid=req.body.rid;
    let query='SELECT * FROM gk_learning WHERE id=?';
    connection.query(query, [rid], (err, result)=>{
        if(err) res.json(err)
        else{
            res.json({message:'Udating data fetched', data:result, status:'ok'})
        }
    })
})

app.post('/update-records', (req, res)=>{
    let incomingdata=req.body;
    let query = 'UPDATE gk_learning SET keyword=?, chapter=?, topic=?, sub_topic=?, sub_topic_points=?, gk_hindi_translation=?, some_useful_links=? WHERE id=?'
    connection.query(query,[incomingdata.keyword, incomingdata.chapter, incomingdata.topic, incomingdata.sub_topic, incomingdata.sub_topic_points,incomingdata.gk_hindi_keywords,incomingdata.some_useful_links, incomingdata.rid], (err, result)=>{
        if(err) res.json(err)   
        else{
            res.json({message:'Data Updated!', status:'ok'})
        }
    })

})


app.listen(8000,()=>{
    console.log('Server is running at port: 8000')
})