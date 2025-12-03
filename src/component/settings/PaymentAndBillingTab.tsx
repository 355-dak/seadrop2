import React, { useState } from "react";
import TransactionHistory from "./TransactionHistory";
import { payment$ } from "@/store/setting";
import { observer } from "@legendapp/state/react";
import AddPaymentMethod from "../Payments/AddPaymentMethod";
import { useRouter } from "next/navigation";

function PaymentAndBillingTab() {
  const [showNewPayment, setShowNewPayment] = useState(false);

  const paymentMethods = [
    { id: 1, cardNumber: "1234 3434 1234 1234", isDefault: false },
    { id: 2, cardNumber: "1234 6756 1234 1234", isDefault: false },
  ];

  const showHistory = () => {
    payment$.showBackButton.set(true);
    payment$.showHistory.set(false);
  };

  const handleAddPaymentMethod = () => {
    setShowNewPayment(true); // Show the new screen
  };

  const handleBack = () => {
    setShowNewPayment(false); // Show the previous screen
  };
  const router = useRouter();
  return (
    <div className="space-y-6 px-4 md:px-4">
      {showNewPayment ? (
        <div className=" flex flex-col items-center justify-center space-y-4">
          {/* <Elements stripe={stripePromise}>
            <CheckoutForm />
          </Elements> */}

          <AddPaymentMethod onSubmit={() => {}} onBack={handleBack} />

          <button
            className="w-[50%] bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 transition-colors duration-200 mt-8 uppercase"
            onClick={handleBack}
          >
            Back
          </button>
        </div>
      ) : payment$?.showHistory?.get() == true ? (
        <div>
          <div className="mb-6">
            <h1 className="text-white text-[20px] mb-1">Payment Methods</h1>
            <p className="text-[#C3C3C3] text-[12px]">
              Add or update your payment details
            </p>
          </div>
          <div>
            <button
              onClick={handleAddPaymentMethod}
              className="bg-[#0061E0] rounded-lg text-white  w-[80%] p-2 uppercase "
            >
              + add new payment method
            </button>
          </div>
          <div>
            <div className="min-h-screen  p-8">
              <div className="max-w-4xl mx-auto  rounded-lg  p-6">
                <div className="mb-6">
                  <h2 className="text-lg text-left font-semibold mb-4">
                    Default Payment Option
                  </h2>
                  <div className="flex  items-center  ">
                    <div className="flex justify-between items-center w-[85%]">
                      <div className="border border-gray-50 rounded-lg bg-white text-left p-2 flex   gap-2 justify-between w-[85%] ">
                        <div>
                          <p className="text-sm text-black">Card number</p>
                          <p className="font-medium text-[#0061E0]">
                            1234 1234 1234 1234
                          </p>
                        </div>
                        <div className="flex items-center justify-center">
                          <img src="/images/visa.png" alt="Credit card" />
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push("/view-card")}
                      className="text-blue-500 hover:underline"
                    >
                      <img src="/images/editPencil.png" alt="edit" />
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg text-left font-semibold mb-2">
                    Previously Used Payment Options
                  </h2>
                  {paymentMethods.map((method) => (
                    <div key={method.id} className=" py-4">
                      <div className="flex  items-center  ">
                        <div className="flex justify-between items-center w-[85%]">
                          <div className="border border-gray-50 rounded-lg bg-white text-left p-2 flex   gap-2 justify-between w-[85%]">
                            <div>
                              <p className="text-sm text-black">Card number</p>
                              <p className="font-medium text-[#0061E0]">
                                {method.cardNumber}
                              </p>
                            </div>
                            <div className="flex items-center justify-center">
                              <img src="/images/visa.png" alt="Credit card" />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <button
                            onClick={() => router.push("/view-card")}
                            className="text-blue-500 hover:underline"
                          >
                            <img src="/images/editPencil.png" alt="edit" />{" "}
                          </button>
                          <button className="text-red-500 hover:underline">
                            <img src="/images/deleteIcon.png" alt="edit" />{" "}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <p
                    className="text-blue-500 underline cursor-pointer hover:underline"
                    onClick={() => showHistory()}
                  >
                    View transaction history
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <TransactionHistory />
      )}
    </div>
  );
}

export default observer(PaymentAndBillingTab);
