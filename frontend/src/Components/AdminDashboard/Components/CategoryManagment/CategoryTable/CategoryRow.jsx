
const CategoryRow = ({ category, categoryLookup , onDelete , onEdit}) => {

  const parentName = category.parentId ? categoryLookup[category.parentId] : "—"

  return (
    <>
      <tr>
        <td>{category.name}</td>

        <td>{parentName}</td>

        <td>
          {category.hasdropDown ? "Yes" : "No"}
        </td>

        <td>
          {category.isHeading ? "Yes" : "No"}
        </td>

        <td>
          <button onClick={() => onEdit(category)}>Edit</button>
          <button onClick={() => onDelete(category)}>Delete</button>
        </td>
      </tr> 
    </>
  );
};

export default CategoryRow;