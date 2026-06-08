import React, { useEffect, useState } from "react";

function PurchaseSuccess() {
  const [purchase, setPurchase] = useState(null);

  useEffect(() => {
    const savedPurchase = JSON.parse(localStorage.getItem("purchase"));
    setPurchase(savedPurchase);
  }, []);

  if (!purchase) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-red-600">No purchase found!</h2>
      </div>
    );
  }

  return (
    <div className="p-6 text-center bg-gray-100 min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold text-green-600">Purchase Successful!</h2>
      <p className="mt-2 text-gray-700">You have purchased the following products:</p>

      <ul className="mt-4 space-y-2">
        {purchase.items.map((item, index) => (
          <li key={index} className="flex justify-between w-80 border-b pb-2">
            <span>{item.title}</span>
            <span>${item.price}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-6 text-xl font-bold text-blue-700">
        Total Amount: ${purchase.total.toFixed(2)}
      </h3>
    </div>
  );
}

export default PurchaseSuccess;
