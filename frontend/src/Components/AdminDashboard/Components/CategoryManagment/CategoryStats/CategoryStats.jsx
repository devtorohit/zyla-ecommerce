import "./CategoryStats.css";

const CategoryStats = ({ categories }) => {

    const countCategory = (category)=>{
        const children = category.children || []
        const countchildren = children.reduce((total , child)=>{
            return total + countCategory(child)
        },0)

        return 1 + countchildren
    }

    const totalcategories = categories.reduce((total , category)=>{
        return total + countCategory(category)
    },0)

    const rootcategories = categories.length

    const subcategories = totalcategories - rootcategories
  return (
    <section className="category-stats">

    <div className="category-stat-card">
        <div className="category-stat-icon total-icon">
        #
        </div>

        <div className="category-stat-content">
            <span>Total Categories</span>
            <strong>{totalcategories}</strong>
        </div>
    </div>

      <div className="category-stat-card">
        <div className="category-stat-icon root-icon">
          ◎
        </div>

        <div className="category-stat-content">
          <span>Root Categories</span>
          <strong>{rootcategories}</strong>
        </div>
      </div>

      <div className="category-stat-card">
        <div className="category-stat-icon sub-icon">
          ↳
        </div>

        <div className="category-stat-content">
          <span>Subcategories</span>
          <strong>{subcategories}</strong>
        </div>
      </div>

    </section>
  );
};

export default CategoryStats;