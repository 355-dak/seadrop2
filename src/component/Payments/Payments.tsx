"use client";
import React, { useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "@/component/CheckoutForm";
import { loadStripe } from "@stripe/stripe-js";
import EmailPopOver from "@/component/EmailPopOver/EmailPopOver";
import { formData$ } from "@/store/formData";
import { submitPaymentDetails } from "@/services/apicall";
import { observer } from "@legendapp/state/react";
// import PaypalButton from "../PaypalButton/PaypalButton";
const Payments: React.FC = ({ locale, dict }: any) => {
  const router = useRouter();
  const [paymentOption, setPaymentOption] = useState<
    "wallet" | "credit" | "direct" | "paypal"
  >("wallet");

  const params = useParams();
  const paymentId = params?.slug?.[0];
  const [paymentIdValue, setPaymentIdValue] = useState(paymentId);
  const [showPopover, setShowPopover] = useState(false);

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
    "pk_test_51RNryKIdjktgQ6T96W26K7kmrzknxUwyauujj2pLYQtKkPZHpdV6qti2HOqRnKIZbhvgCblXasEUM5AoRD3XEAcG00NTj78yge"
  );

  // Get payment amount with fallback
  const getPaymentAmount = () => {
    try {
      // Use optional chaining and type assertion to avoid TypeScript errors
      const paymentData = formData$?.payment as any;
      return paymentData?.amount?.get?.() || "0";
    } catch (error) {
      console.warn("Could not get payment amount from formData");
      return "0";
    }
  };

  const submitCreditRequest = async () => {
    const amount = getPaymentAmount();
    if (!amount || amount === "0") {
      console.error("Payment amount not found");
      return;
    }
    
    submitPaymentDetails({
      order_id: paymentIdValue,
      user_id: formData$?.formData?.user_id?.get(),
      payment_type: "credit",
      amount: amount,
      notes: "Requesting credit for shipment",
    }).then((res) => {
      setShowPopover(true);
    });
  };

  const submitWalletRequest = async () => {
    const amount = getPaymentAmount();
    if (!amount || amount === "0") {
      console.error("Payment amount not found");
      return;
    }
    
    submitPaymentDetails({
      order_id: paymentIdValue,
      user_id: localStorage.getItem("seaDropId"),
      payment_type: "wallet",
      amount: amount,
      notes: "Requesting wallet for shipment",
    }).then((res) => {
      setShowPopover(true);
    });
  };
  return (
    <div className="flex flex-col lg:flex-row min-h-screen justify-center text-white">
   

      {showPopover && (
        <EmailPopOver
          text={dict?.payment?.verificationMessage}
          // path="/dashboard"
          path={`/${locale}/dashboard`}
          btnText={dict?.payment?.close}
        />
      )}

      {/* Form Section */}
      <div className="min-h-screen p-2 xs:p-4 sm:p-6 md:p-8 flex justify-center items-start">
       

                                 <div className="w-full max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:w-[30vw] xl:max-w-4xl 2xl:max-w-6xl bg-[#01285c] rounded-lg p-3 xs:p-4 sm:p-6 md:p-8 mt-8 xs:mt-12 sm:mt-16 md:mt-20 lg:mt-24 flex flex-col items-center ">
          <div className="w-full px-2 xs:px-4 sm:px-6">

         
          <h1 className="text-xl font-bold mb-6 text-white">
            {dict?.payment?.orderNumber} {paymentIdValue}
            {paymentIdValue}
          </h1>
        
          <div className="  flex text-white">
            
            <div className="flex justify-center items-center gap-2 ">
              <p className="text-md"> {dict?.payment?.total}:</p>
                              <p className="font-bold text-md text-white">
                  ${getPaymentAmount()}
                </p>
            </div>
          </div>
          <br/>
          <h1 className="text-xl font-bold mb-6">
            {" "}
            {dict?.payment?.chooseOption}
          </h1>
          <div className="grid grid-cols-2 gap-2 xs:gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex items-center">
              <input
                type="radio"
                id="wallet"
                name="paymentOption"
                value="wallet"
                checked={paymentOption === "wallet"}
                onChange={() => setPaymentOption("wallet")}
                className="mr-2 w-3 h-3 xs:w-4 xs:h-4 text-blue-600"
              />
              <label htmlFor="wallet" className="text-xs xs:text-sm text-white cursor-pointer">
                {dict?.payment?.wallet}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="credit"
                name="paymentOption"
                value="credit"
                checked={paymentOption === "credit"}
                onChange={() => setPaymentOption("credit")}
                className="mr-2 w-3 h-3 xs:w-4 xs:h-4 text-blue-600"
              />
              <label htmlFor="credit" className="text-xs xs:text-sm text-white cursor-pointer">
                {dict?.payment?.credit}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="direct"
                name="paymentOption"
                value="direct"
                checked={paymentOption === "direct"}
                onChange={() => setPaymentOption("direct")}
                className="mr-2 w-3 h-3 xs:w-4 xs:h-4 text-blue-600"
              />
              <label htmlFor="direct" className="text-xs xs:text-sm text-white cursor-pointer">
                {dict?.payment?.direct}
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="paypal"
                name="paymentOption"
                value="paypal"
                checked={paymentOption === "paypal"}
                onChange={() => setPaymentOption("paypal")}
                className="mr-2 w-3 h-3 xs:w-4 xs:h-4 text-blue-600"
              />
              <label htmlFor="paypal" className="text-xs xs:text-sm text-white cursor-pointer">
                {dict?.payment?.paypal}
              </label>
            </div>
          </div>
          {/* Wallet Payment Option */}
          {paymentOption === "wallet" && (
            <>
              <div className="mt-4">
                <p className="text-sm text-[#F4F4F4]">
                  {dict?.payment?.walletBalance}
                  <span className="font-bold ">
                    {" "}
                    ${Number(localStorage.getItem("seaDropWallet"))}
                  </span>
                  <br />
                  <br />
                                     {Number(localStorage.getItem("seaDropWallet")) <
                     Number(getPaymentAmount()) && (
                    <span className="text-red-500">
                      {dict?.payment?.insufficientFunds}
                    </span>
                  )}
                </p>
              </div>

                             {Number(localStorage.getItem("seaDropWallet")) >
                 Number(getPaymentAmount()) && (
                                 <button
                   onClick={() => submitWalletRequest()}
                   className="mt-6 w-full xs:w-auto px-4 xs:px-6 sm:px-8 py-2 xs:py-3 bg-blue-600 text-sm text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                 >
                  {dict?.payment?.confirmPayment}
                </button>
              )}
            </>
          )}
          {/* Credit Payment Option */}
          {paymentOption === "credit" && (
            <>
              {" "}
              <div className="mt-4">
                <p className="text-sm text-[#F4F4F4]">
                  <span className="text-white ">
                    {dict?.payment?.confirmCredit}
                  </span>
                </p>
              </div>
                             <button
                 onClick={() => submitCreditRequest()}
                 className="mt-6 w-full xs:w-auto px-4 xs:px-6 sm:px-8 py-2 xs:py-3 bg-blue-600 text-sm text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
               >
                {dict?.payment?.confirmPayment}
              </button>
            </>
          )}

          {/* Direct Payment Option */}
          {paymentOption === "direct" && (
            <>
              <div>
                <div className="flex items-center gap-4 ">
                  <p>We Accept</p>
                  <img src="/images/visa.svg" alt="Payment Logos" width={40} height={40}/>
                  <img src="/images/american.svg" alt="Payment Logos" width={40} height={40}/>
                  <img src="/images/mastercard.svg" alt="Payment Logos" width={40} height={40}/>
                </div>
                <Elements stripe={stripePromise}>
                  <CheckoutForm />
                </Elements>
              </div>
            </>
          )}

           {/* Paypal Payment Option */}
          {paymentOption === "paypal" && (
            <>
              <div>
               
               
                {/* <PaypalButton amount="15.99" /> */}
                
              </div>
            </>
          )}
</div>
          
        </div>
      </div>
    </div>
  );
};

export default observer(Payments);
