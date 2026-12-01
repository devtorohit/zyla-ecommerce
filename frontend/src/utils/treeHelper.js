export const flatternCategories = (nodes , accmulator = [] , parentId=null)=>{

    if(!accmulator && !Array.isArray(accmulator)){
       accmulator = []
    }

    if(!nodes && !Array.isArray(nodes)){
        return accmulator
    }

    nodes.forEach(node => {
        accmulator.push({
            _id: node._id,
            name: node.name,
            parentId: parentId,
            isHeading: node.isHeading,
            hasdropDown: node.hasdropDown
        })

        if(node.children && node.children.length > 0){
            flatternCategories(node.children , accmulator , node._id)
        }
    });

    return accmulator;
}