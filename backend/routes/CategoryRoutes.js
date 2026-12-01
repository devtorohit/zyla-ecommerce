const express = require('express');
const router = express.Router();
const Category = require("../Contollers/CategoryController");
const {Protect , isadminOnly} = require("../Middleware/AuthMiddleware");

router.get('/v1/get-menu' , Category.getCategoryTreeAPI);

router.post("/v1/create" , Protect , isadminOnly , Category.createCategoryAPI)

router.delete("/v1/:id" , Protect , isadminOnly , Category.deleteCategoryAPI)

router.put("/v1/:id" , Protect , isadminOnly , Category.updateCategoryAPI)

module.exports = router;