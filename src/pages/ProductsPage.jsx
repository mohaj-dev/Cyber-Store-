import Category from '../component/Category';
import Products from '../component/Products';

export default function ProductsPage() {
  return (
    <div className="w-full flex justify-center bg-white py-[40px]">
      <div className="container flex items-start">
        <Category  />
        <Products  />
      </div>
    </div>
  );
}