const express = require("express");
const router = express.Router();

const Service = require("../models/Service");
const createCrudController = require("../controllers/crudController");

const controller = createCrudController(Service);

router.get("/", controller.getAll);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;