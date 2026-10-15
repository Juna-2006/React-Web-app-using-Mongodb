
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");
let db;

async function start() {
    await client.connect();
    db = client.db("studentDB");

    await db.collection("junaid_13488").createIndex(
        { student_id: 1 },
        { unique: true }
    );

    await db.collection("departments").createIndex(
        { department_id: 1 },
        { unique: true }
    );

    app.listen(3000, () => console.log("Server running on port 3000"));
}

app.get("/api/students", async (req, res) => {
    try {
        res.json(await db.collection("junaid_13488").find().toArray());
    } catch (error) {
        res.status(500).json({ error: "Could not fetch students" });
    }
});

app.post("/api/students", async (req, res) => {
    try {
        const { student_id, name, age, course, department_id } = req.body;

        const department = await db.collection("departments").findOne({
            department_id
        });

        if (!department) {
            return res.status(400).json({ error: "Department does not exist" });
        }

        await db.collection("junaid_13488").insertOne({
            student_id,
            name,
            age: Number(age),
            course,
            department_id
        });

        res.json({ message: "Student added" });
    } catch (error) {
        res.status(400).json({
            error: error.code === 11000
                ? "Student ID already exists"
                : "Could not add student"
        });
    }
});

app.put("/api/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid student ID" });
        }

        const { student_id, name, age, course, department_id } = req.body;

        const department = await db.collection("departments").findOne({
            department_id
        });

        if (!department) {
            return res.status(400).json({ error: "Department does not exist" });
        }

        await db.collection("junaid_13488").updateOne(
            { _id: new ObjectId(req.params.id) },
            {
                $set: {
                    student_id,
                    name,
                    age: Number(age),
                    course,
                    department_id
                }
            }
        );

        res.json({ message: "Student updated" });
    } catch (error) {
        res.status(400).json({
            error: error.code === 11000
                ? "Student ID already exists"
                : "Could not update student"
        });
    }
});

app.delete("/api/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid student ID" });
        }

        await db.collection("junaid_13488").deleteOne({
            _id: new ObjectId(req.params.id)
        });

        res.json({ message: "Student deleted" });
    } catch (error) {
        res.status(500).json({ error: "Could not delete student" });
    }
});

app.get("/api/departments", async (req, res) => {
    try {
        res.json(await db.collection("departments").find().toArray());
    } catch (error) {
        res.status(500).json({ error: "Could not fetch departments" });
    }
});

app.post("/api/departments", async (req, res) => {
    try {
        const { department_id, department_name } = req.body;

        if (!department_id || !department_name) {
            return res.status(400).json({ error: "Fill all department fields" });
        }

        await db.collection("departments").insertOne({
            department_id,
            department_name
        });

        res.json({ message: "Department added" });
    } catch (error) {
        res.status(400).json({
            error: error.code === 11000
                ? "Department ID already exists"
                : "Could not add department"
        });
    }
});

app.delete("/api/departments/:id", async (req, res) => {
    try {
        const department = await db.collection("departments").findOne({
            _id: new ObjectId(req.params.id)
        });

        if (!department) {
            return res.status(404).json({ error: "Department not found" });
        }

        await db.collection("junaid_13488").updateMany(
            { department_id: department.department_id },
            { $unset: { department_id: "" } }
        );

        await db.collection("departments").deleteOne({
            _id: department._id
        });

        res.json({
            message: "Department deleted and student records updated"
        });
    } catch (error) {
        res.status(400).json({ error: "Could not delete department" });
    }
});

start().catch(console.error);