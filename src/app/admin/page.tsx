"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminPage() {
  const [language, setLanguage] = useState<"en" | "es">("en");

  const [products, setProducts] = useState([
    { id: 1, name: "Brazilian Straight Wig", price: 180, stock: 10 },
    { id: 2, name: "Luxury Body Wave", price: 150, stock: 8 },
    { id: 3, name: "Premium Hair Extensions", price: 120, stock: 15 }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: ""
  });

  function addProduct() {
    if (!newProduct.name || !newProduct.price) {
      alert("Enter product details");
      return;
    }

    setProducts([
      ...products,
      {
        id: Date.now(),
        name: newProduct.name,
        price: Number(newProduct.price),
        stock: Number(newProduct.stock)
      }
    ]);

    setNewProduct({ name: "", price: "", stock: "" });
  }

  function deleteProduct(id: number) {
    setProducts(products.filter(product => product.id !== id));
  }

  const t = language === "en" ? {
    title: "Administration Dashboard",
    products: "Products",
    add: "Add Product",
    name: "Product Name",
    price: "Price (€)",
    stock: "Stock",
    action: "Action",
    delete: "Delete",
    orders: "Orders",
    customers: "Customers",
    appointments: "Appointments"
  } : {
    title: "Panel de Administración",
    products: "Productos",
    add: "Añadir Producto",
    name: "Nombre del Producto",
    price: "Precio (€)",
    stock: "Inventario",
    action: "Acción",
    delete: "Eliminar",
    orders: "Pedidos",
    customers: "Clientes",
    appointments: "Citas"
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2]">

      <header className="bg-[#542536] text-white p-6 flex justify-between">
        <Link href="/" className="text-2xl tracking-widest">
          BEULAHAIRS
        </Link>

        <button onClick={() =>
          setLanguage(language === "en" ? "es" : "en")
        }>
          {language === "en" ? "ESPAÑOL" : "ENGLISH"}
        </button>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-12">

        <h1 className="text-4xl font-serif text-[#542536] mb-10">
          {t.title}
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">

          {[t.products, t.orders, t.customers, t.appointments].map(item => (
            <div key={item} className="bg-white p-7 shadow-sm">
              <p className="text-sm text-gray-500">{item}</p>
              <h2 className="text-3xl text-[#542536] mt-3">0</h2>
            </div>
          ))}

        </div>

        <section className="bg-white p-6 md:p-10 shadow-sm">

          <h2 className="text-2xl font-serif text-[#542536] mb-8">
            {t.products}
          </h2>

          <div className="grid md:grid-cols-4 gap-4 mb-8">

            <input
              placeholder={t.name}
              value={newProduct.name}
              onChange={e => setNewProduct({
                ...newProduct,
                name: e.target.value
              })}
              className="border p-4"
            />

            <input
              type="number"
              placeholder={t.price}
              value={newProduct.price}
              onChange={e => setNewProduct({
                ...newProduct,
                price: e.target.value
              })}
              className="border p-4"
            />

            <input
              type="number"
              placeholder={t.stock}
              value={newProduct.stock}
              onChange={e => setNewProduct({
                ...newProduct,
                stock: e.target.value
              })}
              className="border p-4"
            />

            <button
              onClick={addProduct}
              className="bg-[#542536] text-white p-4"
            >
              + {t.add}
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-[#F0E7DE]">
                <tr>
                  <th className="p-4">{t.name}</th>
                  <th className="p-4">{t.price}</th>
                  <th className="p-4">{t.stock}</th>
                  <th className="p-4">{t.action}</th>
                </tr>
              </thead>

              <tbody>

                {products.map(product => (
                  <tr key={product.id} className="border-b">

                    <td className="p-4">{product.name}</td>

                    <td className="p-4">
                      €{product.price}
                    </td>

                    <td className="p-4">
                      {product.stock}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-600"
                      >
                        {t.delete}
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </section>

      </div>

      <footer className="bg-[#542536] text-white text-center p-8">
        BEULAHAIRS © 2026
      </footer>

    </main>
  );
}
