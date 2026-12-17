use('24wh1a0571_db_user');

db.createCollection("students")

db.students.insertMany([
    {
        rollNo: 101,
        name: "Rahul",
        age: 20,
        department: "CSE",
        marks: 85
    },
    {
        rollNo: 102,
        name: "Priya",
        age: 21,
        department: "ECE",
        marks: 90
    },
    {
        rollNo: 103,
        name: "Arjun",
        age: 19,
        department: "CSE",
        marks: 78
    },
    {
        rollNo: 104,
        name: "Sneha",
        age: 22,
        department: "IT",
        marks: 95
    }
])
db.students.find()
db.students.find().pretty()
db.students.findOne({rollNo: 102})
db.students.find({department: "CSE"})
db.students.find({marks: {$gt: 80}})


db.students.updateOne({rollNo: 101}, {$set: {marks: 82}})
db.students.updateMany({department: "CSE"}, {$set: {department: "Computer Science"}})

db.students.deleteOne({rollNo: 104})
db.students.deleteMany({marks: {$lt: 80}})