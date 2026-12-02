
const express = require('express');
const mongoose = require('mongoose');

// Creating Server in Express
const app = express();

app.use(express.json());


// Recipe Schema
let recipeSchema = mongoose.Schema({

    id: {
        type: Number
    },

    name: {
        type: String,
        required: [true, "Please Give Recipe Name"]
    },

    ingredients: {
        type: [String],
        required: [true, "Please Give Ingredients"]
    },

    instructions: {
        type: [String],
        required: [true, "Please Give Instructions"]
    },

    prepTimeMinutes: {
        type: Number
    },

    cookTimeMinutes: {
        type: Number
    },

    servings: {
        type: Number
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"]
    },

    cuisine: {
        type: String
    },

    caloriesPerServing: {
        type: Number
    },

    tags: {
        type: [String]
    },

    userId: {
        type: Number
    },

    image: {
        type: String
    },

    rating: {
        type: Number
    },

    reviewCount: {
        type: Number
    },

    mealType: {
        type: [String]
    }

});


// Model Creation
let recipeModel = mongoose.model("Recipe", recipeSchema);


// GET - Get All Recipes
app.get("/recipes", (req, res) => {

    recipeModel.find()
        .then((data) => {
            res.send(data);
        })
        .catch((err) => {
            res.status(500).send(err.message);
        });

});


// POST - Add New Recipe
app.post("/recipes", (req, res) => {

    let body = req.body;

    recipeModel.create(body)
        .then((data) => {
            res.send({
                message: "Recipe Added Successfully",
                data: data
            });
        })
        .catch((err) => {
            res.status(400).send(err.message);
        });

});


// PUT - Update Recipe
app.put("/recipes/:id", (req, res) => {

    let id = req.params.id;
    let body = req.body;

    recipeModel.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true
    })
        .then((data) => {
            if (data) {
                res.send(data);
            } else {
                res.send("Recipe Not Found");
            }
        })
        .catch((err) => {
            res.status(400).send(err.message);
        });

});


// PATCH - Update Particular Fields
app.patch("/recipes/:id", (req, res) => {

    let id = req.params.id;
    let body = req.body;

    recipeModel.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true
    })
        .then((data) => {
            if (data) {
                res.send(data);
            } else {
                res.send("Recipe Not Found");
            }
        })
        .catch((err) => {
            res.status(400).send(err.message);
        });

});


// DELETE - Delete Recipe
app.delete("/recipes/:id", (req, res) => {

    let id = req.params.id;

    recipeModel.findByIdAndDelete(id)
        .then((data) => {
            if (data) {
                res.send("Recipe Deleted Successfully");
            } else {
                res.send("Recipe Not Found");
            }
        })
        .catch((err) => {
            res.status(400).send(err.message);
        });

});


// Connecting MongoDB
mongoose.connect("mongodb://localhost:27017/Iswarya")
    .then(() => {
        console.log("Connected To MongoDB");
    })
    .catch((err) => {
        console.log(err);
    });


// Connecting To Port Number
app.listen(9127, () => {
    console.log("Server is Running on Port 9127");
});
