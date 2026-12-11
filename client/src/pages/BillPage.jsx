import { Button, Table, Input, Space, Spin } from "antd";
import { useEffect, useState, useRef } from "react";
import { SearchOutlined } from "@ant-design/icons";
import { PrintBill } from "../components/bills/PrintBill.jsx";
import { Header } from "../components/header/Header.jsx";

export const BillPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [billItems, setBillItems] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const searchInput = useRef(null);

  useEffect(() => {
    const getBills = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          import.meta.env.VITE_SERVER_URL + "/api/bills/get-all",
        );
        const data = await res.json();
        setBillItems(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Faturalar getirilemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    getBills();
  }, []);

  // Çökmeyen Güvenli Tablo İçi Arama Filtresi
  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
    }) => (
      <div
        style={{ padding: 8 }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Input
          ref={searchInput}
          placeholder={`Ara...`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => confirm()}
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => confirm()}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Ara
          </Button>
          <Button
            onClick={() => clearFilters && clearFilters()}
            size="small"
            style={{ width: 90 }}
          >
            Sıfırla
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex]
            .toString()
            .toLowerCase()
            .includes(value.toLowerCase())
        : false,
  });

  const columns = [
    {
      title: "Müşteri Adı",
      dataIndex: "customerName",
      key: "customerName",
      ...getColumnSearchProps("customerName"),
      render: (text) => <b>{text || "İsimsiz"}</b>,
    },
    {
      title: "Telefon Numarası",
      dataIndex: "customerPhoneNumber",
      key: "customerPhoneNumber",
      ...getColumnSearchProps("customerPhoneNumber"),
      render: (text) => text || "-",
    },
    {
      title: "Oluşturma Tarihi",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <span>{text ? text.substring(0, 10) : "-"}</span>,
    },
    {
      title: "Ödeme Yöntemi",
      dataIndex: "paymentMode",
      key: "paymentMode",
      render: (text) => <span>{text || "Nakit"}</span>,
    },
    {
      title: "Toplam Fiyat",
      dataIndex: "totalAmount",
      key: "totalAmount",
      render: (text) => <span>{Number(text || 0).toFixed(2)}₺</span>,
      sorter: (a, b) => (a.totalAmount || 0) - (b.totalAmount || 0),
    },
    {
      title: "İşlemler",
      dataIndex: "action",
      key: "action",
      render: (_, record) => (
        <Button
          type="link"
          className="pl-0 font-semibold"
          onClick={() => {
            setCustomer(record);
            setIsModalOpen(true);
          }}
        >
          Yazdır
        </Button>
      ),
    },
  ];

  return (
    <>
      <Header />
      <h1 className="text-4xl font-bold text-center mb-6">Faturalar</h1>
      <div className="px-6 pb-20">
        {loading ? (
          <div className="flex justify-center items-center min-h-300px">
            <Spin
              size="large"
              className="absolute top-1/2 h-screen w-screen flex justify-center"
            />
          </div>
        ) : (
          <Table
            dataSource={billItems}
            columns={columns}
            bordered
            pagination={false}
            rowKey="_id"
            scroll={{ x: 1000, y: 400 }}
          />
        )}
      </div>

      <PrintBill
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        customer={customer}
      />
    </>
  );
};

export default BillPage;
