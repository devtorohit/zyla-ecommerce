const Category = require('../models/Category')
const {getCatgeoryTreeWithLock} = require('../services/categoryService')


module.exports.getCategoryTreeAPI = async (req, res) => {
    try {
        const finalTree = await getCatgeoryTreeWithLock()

          return res.status(200).json({
            success: true,
            data: finalTree
        });
        }
    catch (error) {
        console.log("CATEGORY ERROR", error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

module.exports.createCategoryAPI = async (req, res) => {
    try {
        const { name, parentId, isHeading, hasdropDown } = req.body;

        const trimmedName = name.trim();

        if (!name || !trimmedName) {
            return res.status(400).json({
                success: false,
                message: "Please fill in the required Category Title."
            });
        }


        const newCategory = new Category({
            name: trimmedName,
            parentId: parentId ? parentId : null,
            isHeading: isHeading || false,
            hasdropDown: hasdropDown || false
        });

        await newCategory.save();

        return res.status(201).json({
            success: true,
            message: "Category node created successfully",
            value: newCategory
        });

    }
    catch (error) {
        console.error("CREATE CATEGORY ERROR:", error);
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Category already exists!"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


module.exports.deleteCategoryAPI = async (req, res) => {
    try {
        const categoryid = req.params.id

        const category = await Category.findById(categoryid)

        if (!category) {
            return res.status(404).json({ success: false, message: "Category Does'nt Exist" })
        }

        if (category.parentId === null) {
            return res.status(409).json({ success: false, message: "Root Category cannot be deleted" })
        }

        const childCategory = await Category.findOne({
            parentId: categoryid
        })

        if (childCategory) {
            return res.status(409).json({ success: false, message: `${childCategory.name} is a children` })
        }

        await category.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });


    }
    catch (error) {
        console.error("Delete Category Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

module.exports.updateCategoryAPI = async (req, res) => {

    try {
        const categoryId = req.params.id

        const { name, parentId, isHeading, hasdropDown } = req.body

        const category = await Category.findById(categoryId)

        const trimmedName = name.trim()
        const normalizedNamed = name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "")
        const newparentId = parentId ? parentId : null

        if (!name || !trimmedName) {
            return res.status(400).json({ success: false, message: "Catgeory Name is Required" })
        }

        if (!category) {
            return res.status(404).json({ success: false, message: "Category does not exist" })
        }

        if (category.parentId === null && parentId) {
            return res.status(400).json({ success: false, message: "Root categories cannot be moved under another category." })
        }
        if (newparentId && newparentId.toString() === categoryId.toString()) {
            return res.status(400).json({ success: false, message: "Category itself cannot be own parent " })
        }

        if (newparentId) {
            const proposedParentCategory = await Category.findById(newparentId)

            if (!proposedParentCategory) {
                return res.status(404).json({ success: false, message: "Propsed Parent does not exist" })
            }
            // prvent circular hierarchy or calculate threelevel buisness rule
            let current = proposedParentCategory
            let parentDepth = 0
            while (current) {
                if (current._id.toString() === categoryId.toString()) {
                    return res.status(400).json({ success: false, message: "Cannot move a category under its own descendant." })
                }

                parentDepth++
                current = current.parentId
                    ? await Category.findById(current.parentId)
                    : null;
            }
            const subtreeDepth = await getSubTreeDepth(categoryId)

            if (parentDepth + subtreeDepth > 3) {
                return res.status(400).json({ success: false, message: "Category cannot Exceed 3 level" })
            }
        }

        category.name = trimmedName
        category.parentId = newparentId
        category.normalizedNamed = normalizedNamed
        category.isHeading = isHeading
        category.hasdropDown = hasdropDown

        const updatedcategory = await category.save()

        return res.status(200).json({ success: true, message: "Category updated successfully", value: updatedcategory })
    }
    catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: "Category alreday exist" })
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

