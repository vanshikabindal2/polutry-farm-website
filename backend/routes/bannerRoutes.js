const express = require("express");
const router = express.Router();

const Banner = require("../models/Banner");
const createCrudController = require("../controllers/crudController");

const controller = createCrudController(Banner);

router.get("/", controller.getAll);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;