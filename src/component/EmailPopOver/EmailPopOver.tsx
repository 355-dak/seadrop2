"use client";
import { useRouter } from "next/navigation";

interface EmailPopOverProps {
  text: string;
  path: string;
  btnText: string;
}

const ConfirmationCard = ({ text, path, btnText }: EmailPopOverProps) => {
  const router = useRouter();
  return (
    <div className="flex items-center justify-center p-4 ">
      <div
        className="h-[397px] w-[307px] flex items-center justify-center flex-col bg-slate-200/80 backdrop-blur-sm rounded-3xl shadow-lg p-8  max-w-sm text-center fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundImage: "url('/images/emailBg.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          zIndex: "9999999999999999",
        }}
      >
        <div className="flex justify-center mb-6">
          <div className="p-4">
            {/* <Mail className="w-8 h-8 text-gray-500" strokeWidth={1.5} /> */}
            <img
              src="/images/emailIcon.png"
              alt="Email"
              className=" text-white"
            />
          </div>
        </div>

        <p className="text-white text-lg mb-8">{text}</p>

        <button
          className="w-full bg-blue-600 text-white py-2.5 px-6 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          onClick={() => {
            router.push(path);
          }}
        >
          {btnText}
        </button>
      </div>
    </div>
  );
};

export default ConfirmationCard;
