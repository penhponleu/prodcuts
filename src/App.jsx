import CourseCard from "./components/CourseCard";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import data from "./data/course";
import products from "./data/product";
function App() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-amber-50">
      <div className="w-10/12 mx-auto ">
        {/* header */}
        <Header />
        {/* grid  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              products={p}
              title={p.title}
              colorCount={p.colorCount}
              price={p.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
