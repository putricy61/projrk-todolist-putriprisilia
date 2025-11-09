const express = require('express')
const port = 8000
const app = express()
app.use(express.json())

const task = [
    {"id": 1, "tugas": "mengerjakan tugas", "progres": "sedang dikerjakan", "kategori": "kuliah"},
    {"id": 2, "tugas": "mengembalikan buku", "progres": "sudah selesai", "kategori": "kuliah"},
    {"id": 3, "tugas": "zoom koordinasi event", "progres": "belum selesai", "kategori": "organisasi"},
    {"id": 4, "tugas": "mengerjakan proposal event", "progres": "sedang dikerjakan", "kategori": "organisasi"},
]

app.get('/tasks',(req,res)=>{
    res.status(200).json(
        {
            "total": task.length,
            "data": task,
            "note": "All Task List"
        }
    )
})

app.post('/tasks',(req,res)=>{
    const{tugas, progres, kategori}=req.body;

    const newTask = {
        "id": task.length +1,
        "tugas": tugas,
        "progres": progres,
        "kategori": kategori
    }
    task.push(newTask)
    res.status(200).json({
        message: "Task masuk",
        data: newTask
    })
})

app.get('/tasks/:id',(req,res)=>{
    let id_list = parseInt(req.params.id)
    let result = task.filter(s => s.id === id_list)

    if (result.length == 0){
        return res.status(400).json({
            status: "task Not Found"
        })
    }
    res.status(200).json({
        message: "Task Found",
        data: result
    })
})

app.delete('/tasks/:id',(req,res)=>{
    let id = parseInt(req.params.id)
    console.log(id);
    let findId = task.findIndex(s=>s.id===id)
    if(findId==-1){
        return res.status(400).json({
            message: "task not found"
        })
    }

    task.splice(findId, 1)
    res.status(200).json({
        message: "delete success",
        data: task
    })
    
})

app.put('/tasks/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const {tugas, progres, kategori} =req.body

    let findId = task.find(s => s.id === id)
    console.log(findId);
    
    if (!findId){
        return res.status(400).json({
            message: "Task id not found"
        })
    }
    if (tugas) findId.tugas = tugas
    if (progres) findId.progres = progres
    if (kategori) findId.kategori = kategori
    res.status(200).json({
        message: "edit berhasil",
        data: task
    })

})


app.listen(port,()=>{
    console.log(`Server Run at http://localhost:${port}`)
})
