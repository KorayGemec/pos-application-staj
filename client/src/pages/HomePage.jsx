import { useEffect, useState } from "react";
import { Header } from "../components/header/Header.jsx";
import { Categories } from "../components/categories/Categories.jsx";
import { Products } from "../components/products/Products.jsx";
import { CartTotals } from "../components/cart/CartTotals.jsx";
import { Spin } from "antd";

export const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryTitle, setCategoryTitle] = useState("Tümü");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_SERVER_URL + "/api/categories/get-all",
        );
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log("Kategori getirme hatası:", error);
      }
    };
    getCategories();
  }, []);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          import.meta.env.VITE_SERVER_URL + "/api/products/get-all",
        );
        const data = await res.json();
        const productList = Array.isArray(data) ? data : [];
        setProducts(productList);
        setFiltered(productList);
      } catch (error) {
        console.log("Ürün getirme hatası:", error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (categoryTitle && categoryTitle !== "Tümü") {
      result = result.filter((item) => item.category === categoryTitle);
    }

    if (search.trim() !== "") {
      result = result.filter((item) =>
        item.title
          ? item.title.toLowerCase().includes(search.toLowerCase().trim())
          : false,
      );
    }

    setFiltered(result);
  }, [products, categoryTitle, search]);

  return (
    <>
      <Header setSearch={setSearch} />
      {loading ? (
        <div className="flex justify-center items-center min-h-400px">
          <Spin
            size="large"
            className="absolute top-1/2 h-screen w-screen flex justify-center"
          />
        </div>
      ) : (
        <div className="home px-6 flex md:flex-row flex-col justify-between gap-10 md:pb-0 pb-24">
          <div className="categories overflow-auto max-h-calc(100vh_-_112px) md:pb-10">
            <Categories
              categories={categories}
              setCategories={setCategories}
              categoryTitle={categoryTitle}
              setCategoryTitle={setCategoryTitle}
            />
          </div>
          <div className="products flex-8 max-h-calc(100vh_-_112px) overflow-y-auto pb-10">
            <Products
              categories={categories}
              filtered={filtered}
              products={products}
              setProducts={setProducts}
            />
          </div>
          <div className="cart-wrapper min-w-300px md:-mr-24px md:-mt-24px border">
            <CartTotals />
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;
