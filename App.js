const express = require('express')
const port = 8000
const app = express()
app.use(express.json())

const students = [
    {"id": 1, "nim":"11", "name": "A", "prodi": 'ti'},
    {"id": 2, "nim":"12", "name": "B", "prodi": 'ti'},
    {"id": 3, "nim":"13", "name": "C", "prodi": 'te'},
    {"id": 4, "nim":"14", "name": "D", "prodi": 'te'}
]

app.get('/students',(req,res)=>{
    //menampilkan semua data siswa

    res.status(200).json(
        {
            "total" : students.length,
            "data" : students,
            "note" : "All Student List"
        }
    )
})


app.get('/students/:id',(req,res)=>{
    let id_students = parseInt(req.params.id)
    let result = students.filter(s => s.id === id_students)


    if (result.length ==0){
        return res.status(400).json({
            status : "Data Not Found"
        })
    }

    res.status(200).json({
        message : "Student Found",
        data : result
    })

    
})

app.post('/students',(req,res)=>{
    const {nim, nama,prodi} = req.body;
    if(!nim || !nama || !prodi){
        return res.status(400).json({
            message: "Nim, Name and Prodi are Required"
        })
    }
    let findNim = students.find(s => s.nim === nim)
    if(findNim){
        return res.status(400).json({
            message: "Nim is Already exist"
        })
    }

    const newStudent = {

        "id" : students.length + 1,
        "nim" : nim,
        "nama" : nama,
        "prodi" :prodi
    }
    students.push(newStudent)
    res.status(200).json({
        message: "Data masuk",
        data: newStudent
    })    
})


app.delete('/students/:nim',(req,res)=>{
    let nim = req.params.nim
    console.log(nim);
    let findNim = students.findIndex(s=>s.nim===nim)
    if(findNim==-1){
        return res.status(400).json({
            message: "datanot found"
        })
    }

    students.splice(findNim, 1)
    res.status(200).json({
        message: "delete success",
        data: students
    })
    
    
})


app.put('/students/:nim',(req,res)=>{
    const nim = req.params.nim
    const {nama,prodi} = req.body

    let findNim = students.find(s => s.nim === nim)
    console.log(findNim);
    
    if (!findNim){
        return res.status(400).json({
            message: "student id not found"
        })
    }
    if (nama) findNim.nama = nama
    if (prodi) findNim.prodi = prodi
    res.status(200).json({
        data : students
    })

})


app.listen(port,()=>{
    console.log(`Server Run at http://localhost:${port}`);
    
})

//HTTP VERB GET
// app.get('/', (req, res)=>{
//     res.send("Express is The Best")
// })
// const http = require('http')
// const port = 8000
// const app = express()
// app.use(express.json())

// const students = [
//     {"id" : 1, "name": "A", "prodi": 'ti'},
//     {"id" : 2,"name": "B", "prodi": 'ti'},
//     {"id" : 3,"name": "C", "prodi": 'te'},
//     {"id" : 4,"name": "D", "prodi": 'te'}
// ]

// app.get('/students',(req,res)=>{
//     //menampilkan semua data siswa

//     res.status(200).json(
//         {
//             "total" : students.length,
//             "data" : students,
//             "note" : "All Student List"
//         }
//     )
// })

// const server = http.createServer((req, res)=>{
//     res.writeHead(200)
//     if(req.url=='/'){
//         res.write("<h1>Welcome to My Server</h1>")
//     }
//     else if(req.url=='/students'){
//         res.write("Student Page")
//         res.write(JSON.stringify(students))
//     }
//     else if(req.url=='/ti'){
//         res.write("Informatics Student")
//         const ti = students.filter(s=> s.prodi == 'ti')
//         res.write(JSON.stringify(ti))
//     }
//     else if(req.url=='/te'){
//         res.write("Electrics student")
//         const te = students.filter(s=> s.prodi == 'te')
//         res.write(JSON.stringify(te))
//     }
//     else{
//         res.write("<h1>Page not found </h1>")
//     }
//     res.end()
// })

// server.listen(port, ()=>{
//     console.log(`Server Run at http://localhost:${port}`);
    
// })