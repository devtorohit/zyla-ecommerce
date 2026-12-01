const mongoose = require("mongoose");

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category is Required"],
    },
    normalizedNamed:{
        type:String,
        required:true
    },
    slug: {
        type: String,
        lowercase: true,
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        default: null
    },
    isHeading: {
        type: Boolean,
        default: false
    },
    hasdropDown: {
        type: Boolean,
        default: false
    }
})

categorySchema.pre("validate" , function(){
    if(this.isModified('name')){
        this.name = this.name.trim(),
        this.normalizedNamed = this.name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "")
        this.slug = this.name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-")
    }
})

categorySchema.index(
    {normalizedNamed:1 , parentId:1},
    {unique:true}
)
module.exports = mongoose.model("Category", categorySchema)