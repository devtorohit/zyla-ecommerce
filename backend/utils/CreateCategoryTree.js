const Category = require('../models/Category')

function createCategoryTree(flatCategories, parentId = null) {
    let CategoryTree = [];
    let dynamicFilter;

    if (parentId === null) {
        dynamicFilter = flatCategories.filter((cat) => cat.parentId === null || cat.parentId === undefined)
    }
    else {
        dynamicFilter = flatCategories.filter((cat) => String(cat.parentId) === String(parentId))
    }

    for (const currentItem of dynamicFilter) {
        CategoryTree.push({
            _id: currentItem._id,
            name: currentItem.name,
            slug: currentItem.slug,
            isHeading: currentItem.isHeading,
            hasdropDown: currentItem.hasdropDown,
            children: createCategoryTree(flatCategories, currentItem._id)
        })
    }

    return CategoryTree;
}

const getSubTreeDepth = async (categoryId) => {
    const children = await Category.find({
        parentId:categoryId
    })

    if(children.length === 0){
        return 1
    }
    
    let maxChildDepth = 0

    for (const child of children) {
        const childDepth = await getSubTreeDepth(child._id)

        if (childDepth > maxChildDepth){
            maxChildDepth = childDepth
        }
    }

    return maxChildDepth + 1
}

module.exports = {getSubTreeDepth , createCategoryTree}