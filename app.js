const express=require("express")
const fs=require("fs")
const app=express()
const PORT=5000

app.use(express.json())

let courses=[]

app.post("/api/courses",(req,res)=>{
const course={id:courses.length+1,...req.body}
courses.push(course)
res.json(course)
})

app.get("/api/courses",(req,res)=>{
res.json(courses)
})

app.listen(PORT,()=>console.log("API running on http://localhost:5000"))
