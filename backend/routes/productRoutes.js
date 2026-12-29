const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const createCrudController = require("../controllers/crudController");

const controller = createCrudController(Product);

router.get("/", controller.getAll);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;