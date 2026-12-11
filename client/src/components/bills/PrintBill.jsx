import { Button, Modal } from "antd";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

export const PrintBill = ({ isModalOpen, setIsModalOpen, customer }) => {
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    content: () => componentRef.current,
  });

  return (
    <Modal
      title="Fatura Yazdır"
      open={isModalOpen}
      footer={false}
      onCancel={() => setIsModalOpen(false)}
      width={850}
    >
      <section className="py-10 bg-black" ref={componentRef}>
        <div className="max-w-5xl mx-auto bg-white p-8">
          <article className="overflow-hidden">
            {/* Logo */}
            <div className="logo my-4">
              <h2 className="text-4xl font-bold text-slate-700">LOGO</h2>
            </div>

            {/* Fatura Başlık Detayları (4 Kolon) */}
            <div className="bill-details mt-6">
              <div className="grid grid-cols-4 gap-6 text-sm">
                <div className="text-slate-500">
                  <p className="font-bold text-slate-700">Fatura Detayı:</p>
                  <p className="text-green-600 font-bold">
                    {customer?.customerName || "Müşteri Adı"}
                  </p>
                  <p>{customer?.customerPhoneNumber || "Telefon Yok"}</p>
                  <p>Ödeme: {customer?.paymentMode || "Nakit"}</p>
                </div>

                <div className="text-slate-500">
                  <p className="font-bold text-slate-700">Fatura:</p>
                  <p>The Boring Company</p>
                  <p>Tesla Street 007</p>
                  <p>İstanbul / Türkiye</p>
                </div>

                <div className="text-slate-500">
                  <p className="font-bold text-slate-700">Fatura Numarası:</p>
                  <p>
                    000
                    {customer?._id
                      ? customer._id.slice(-4).toUpperCase()
                      : "0050"}
                  </p>
                  <p className="font-bold text-slate-700 mt-2">Veriliş Tarihi:</p>
                  <p>
                    {customer?.createdAt
                      ? customer.createdAt.substring(0, 10)
                      : "2026-08-14"}
                  </p>
                </div>

                <div className="text-slate-500">
                  <p className="font-bold text-slate-700">Şartlar:</p>
                  <p>10 Gün</p>
                  <p className="font-bold text-slate-700 mt-2">Vade:</p>
                  <p>
                    {customer?.createdAt
                      ? customer.createdAt.substring(0, 10)
                      : "2026-08-24"}
                  </p>
                </div>
              </div>
            </div>

            {/* Tablo Alanı */}
            <div className="bill-table-area mt-8">
              <table className="min-w-full divide-y divide-slate-300">
                <thead>
                  <tr className="border-b border-slate-300 text-xs font-semibold text-slate-700 uppercase">
                    <th scope="col" className="py-3 text-left w-16">
                      Görsel
                    </th>
                    <th scope="col" className="py-3 text-left">
                      Başlık
                    </th>
                    <th scope="col" className="py-3 text-center w-28">
                      Fiyat
                    </th>
                    <th scope="col" className="py-3 text-center w-20">
                      Adet
                    </th>
                    <th scope="col" className="py-3 text-right w-28">
                      Toplam
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {customer?.cartItems?.length > 0 ? (
                    customer.cartItems.map((item, index) => (
                      <tr key={item._id || index} className="border-b border-slate-200">
                        <td className="py-3">
                          <img
                            src={item.img || "https://via.placeholder.com/50"}
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                        </td>
                        <td className="py-3 font-medium text-slate-800">
                          {item.title || "Ürün Adı Yok"}
                        </td>
                        <td className="py-3 text-center text-slate-600">
                          {Number(item.price || 0).toFixed(2)}₺
                        </td>
                        <td className="py-3 text-center font-bold text-slate-700">
                          {item.quantity || 1}
                        </td>
                        <td className="py-3 text-right font-bold text-slate-800">
                          {(
                            Number(item.price || 0) * Number(item.quantity || 1)
                          ).toFixed(2)}
                          ₺
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center py-6 text-slate-400">
                        Sepete ait ürün detayı bulunamadı.
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot className="text-sm">
                  <tr>
                    <th
                      colSpan={4}
                      className="text-right pt-4 font-normal text-slate-600"
                    >
                      Ara Toplam
                    </th>
                    <td className="text-right pt-4 font-semibold text-slate-800">
                      {Number(customer?.subTotal || 0).toFixed(2)}₺
                    </td>
                  </tr>
                  <tr>
                    <th
                      colSpan={4}
                      className="text-right pt-2 font-normal text-slate-600"
                    >
                      KDV
                    </th>
                    <td className="text-right pt-2 font-semibold text-red-500">
                      +{Number(customer?.tax || 0).toFixed(2)}₺
                    </td>
                  </tr>
                  <tr>
                    <th
                      colSpan={4}
                      className="text-right pt-2 font-bold text-slate-900 text-base"
                    >
                      Genel Toplam
                    </th>
                    <td className="text-right pt-2 font-bold text-green-600 text-base">
                      {Number(customer?.totalAmount || 0).toFixed(2)}₺
                    </td>
                  </tr>
                </tfoot>
              </table>

              {/* Yasal Metin */}
              <div className="border-t pt-6 mt-8 border-slate-200">
                <p className="text-xs font-light text-slate-500 leading-relaxed">
                  Ödeme koşulları 14 gündür. Paketlenmemiş Borçların Geç Ödenmesi
                  Yasası 0000'e göre, serbest çalışanların bu süreden sonra
                  borçların ödenmemesi durumunda gecikme ücreti talep etme hakkına
                  sahip olduklarını lütfen unutmayın.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <div className="flex justify-end mt-4">
        <Button type="primary" size="large" onClick={handlePrint}>
          Yazdır
        </Button>
      </div>
    </Modal>
  );
};
