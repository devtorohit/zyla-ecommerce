require("dotenv").config();
const Category = require("../models/Category")
const mongoose = require('mongoose');
const connectDB = require("../config/db");

const CategoryconflictDetect = async () => {

    const cursor = Category.find({
        normalizedNamed: {
            $exists: false
        }
    }).cursor();

    const seen = new Map();

    const conflicts = [];

    for await (const category of cursor) {
        const trimmedname = category.name.trim();
        const normalizedNamed = trimmedname.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "");
        const parentId = category.parentId;
        const Key = `${normalizedNamed}:${parentId}`;

        if (seen.has(Key)) {
            const existcategory = seen.get(Key);

            conflicts.push({
                existcategory,
                currentCategory: category
            }
            )
        }
        else {
            seen.set(Key, category)
        }
    }

    return conflicts;

}

const migrationfunction = async () => {
    try {
        await connectDB();

        const conflicts = await CategoryconflictDetect();

        if (conflicts.length > 0) {

            for (const conflict of conflicts) {
                console.log("conflict detected");
                console.error(conflict.existcategory);
                console.error(conflict.currentCategory);
            }

            return;
        }

        const cursor = Category.find({
            normalizedNamed: {
                $exists: false
            }
        }).cursor();

        const opeartion = [];
        const BATCH_SIZE = 500;

        for await (const category of cursor) {
            const trimmedname = category.name.trim();
            const normalizedNamed = category.name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "");
            const slug = category.name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-");

            opeartion.push({
                updateOne: {
                    filter: {
                        _id: category._id,
                        normalizedNamed: { $exists: false }
                    },
                    update: {
                        $set: {
                            name: trimmedname,
                            normalizedNamed: normalizedNamed,
                            slug: slug
                        }
                    }
                }
            })

            if (opeartion.length >= BATCH_SIZE) {
                await Category.bulkWrite(opeartion)
                opeartion.length = 0
            }
        }

        //leftover batches
        if (opeartion.length > 0) {
            await Category.bulkWrite(opeartion)
        }

    }
    catch (error) {
        console.error("migration error failed", error)
    }
    finally {
        mongoose.disconnect()
    }
}

migrationfunction();