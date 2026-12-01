import CategoryRow from "./CategoryRow";
import "./CategoryTable.css";
const CategoryTable = ({ categories, onDelete, onEdit }) => {
  const categorylookup = {}

  categories.forEach(cat => {
    categorylookup[cat._id] = cat.name
  });

  return (
    <section className="category-table-wrapper">

      <table className="category-table">

        <thead>
          <tr>
            <th>Category</th>
            <th>Parent</th>
            <th>Dropdown</th>
            <th>Headings</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((cat) => (
            <CategoryRow key={cat._id} category={cat} categoryLookup={categorylookup} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </tbody>

      </table>

    </section>
  );
};

export default CategoryTable;