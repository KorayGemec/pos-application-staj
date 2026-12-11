import { useEffect, useState } from "react";
import { Header } from "../components/header/Header.jsx";
import { StatisticCard } from "../components/statistics/StatisticCard.jsx";
import { Area, Pie } from "@ant-design/plots";
import { Spin } from "antd";

export const StatisticPage = () => {
  const [data, setData] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Kullanıcı adını güvenli şekilde localStorage'dan al
  const getUserName = () => {
    try {
      const user = JSON.parse(localStorage.getItem("posUser"));
      return user?.username || "admin";
    } catch {
      return "admin";
    }
  };

  useEffect(() => {
    const getBills = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          import.meta.env.VITE_SERVER_URL + "/api/bills/get-all",
        );
        const json = await res.json();
        setData(Array.isArray(json) ? json : []);
      } catch (error) {
        console.error("Fatura verisi çekilemedi:", error);
      } finally {
        setLoading(false);
      }
    };

    const getProducts = async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_SERVER_URL + "/api/products/get-all",
        );
        const json = await res.json();
        setProducts(Array.isArray(json) ? json : []);
      } catch (error) {
        console.error("Ürün verisi çekilemedi:", error);
      }
    };

    getBills();
    getProducts();
  }, []);

  // Toplam Kazanç Hesabı
  const totalAmount = () => {
    const amount = data.reduce(
      (total, item) => (Number(item.totalAmount) || 0) + total,
      0,
    );
    return `${amount.toFixed(2)}₺`;
  };

  // Alan (Area) Grafiği Ayarları
  const config = {
    data: data,
    xField: "customerName",
    yField: "subTotal",
  };

  // Pasta (Pie) Grafiği Ayarları
  const config2 = {
    data: data,
    angleField: "totalAmount",
    colorField: "customerName",
    radius: 0.8,
  };

  return (
    <>
      <Header />
      <h1 className="text-4xl font-bold text-center mb-4">İstatistiklerim</h1>
      <div className="px-6 md:pb-0 pb-20">
        {loading ? (
          <div className="flex justify-center items-center min-h-300px">
            <Spin
              size="large"
              className="absolute top-1/2 h-screen w-screen flex justify-center"
            />
          </div>
        ) : (
          <div className="statistic-section">
            <h2 className="text-lg">
              Hoş geldin{" "}
              <span className="text-green-700 font-bold text-xl">
                {getUserName()}
              </span>
            </h2>

            {/* Özet Kartlar */}
            <div className="statistic-cards grid xl:grid-cols-4 md:grid-cols-2 my-10 md:gap-10 gap-4">
              <StatisticCard
                title={"Toplam Müşteri"}
                amount={data?.length || 0}
                img={"/images/user.png"}
              />
              <StatisticCard
                title={"Toplam Kazanç"}
                amount={totalAmount()}
                img={"/images/money.png"}
              />
              <StatisticCard
                title={"Toplam Satış"}
                amount={data?.length || 0}
                img={"/images/sale.png"}
              />
              <StatisticCard
                title={"Toplam Ürün"}
                amount={products?.length || 0}
                img={"/images/product.png"}
              />
            </div>

            {/* Grafikler (Veri varsa render edilir, yoksa çökmez) */}
            {data.length > 0 ? (
              <div className="flex justify-between gap-10 lg:flex-row flex-col items-center mb-10">
                <div className="lg:w-1/2 w-full h-80">
                  <Area {...config} />
                </div>
                <div className="lg:w-1/2 w-full h-80">
                  <Pie {...config2} />
                </div>
              </div>
            ) : (
              <p className="text-center text-gray-500 my-10">
                Grafikleri görüntülemek için henüz kayıtlı fatura bulunmuyor.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default StatisticPage;
