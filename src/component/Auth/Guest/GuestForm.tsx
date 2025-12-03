"use client";
import { useRouter } from "next/navigation";

export default function GuestForm() {
  const router = useRouter();
  return (
    <div
      className="flex  flex-col items-center justify-center min-h-screen bg-blue-100"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-[#0b2240] text-white px-32 m-16 p-16 rounded-3xl shadow-lg w-full max-w-[40%]">
        <div className="flex text-center w-[80%] mx-auto ">
          <div className="h-2 w-full  bg-gray-700 rounded-full mb-12">
            <div className="h-full w-[30%] bg-blue-500 rounded-full"></div>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-6 text-center">
          Enter your details
        </h2>

        <div className="mb-4">
          <label className="block mb-1">Full Name*</label>
          <input
            type="text"
            placeholder="Enter"
            className="w-full p-2 rounded border border-gray-300"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Email*</label>
          <input
            type="email"
            placeholder="Enter"
            className="w-full p-2 rounded border border-gray-300"
          />
        </div>

        <div className="mb-4">
          <label className="block text-white  uppercase mb-2">
            Mobile NUMBER*
          </label>
          <div className="flex">
            <select className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none">
              <option>+1</option>
            </select>
            <input
              type="tel"
              className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-1">Company Name*</label>
          <input
            type="text"
            placeholder="Enter"
            className="w-full p-2 rounded border border-gray-300"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Operation Region*</label>
          <input
            type="text"
            placeholder="Enter"
            className="w-full p-2 rounded border border-gray-300"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1">Website*</label>
          <input
            type="url"
            placeholder="Enter"
            className="w-full p-2 rounded border border-gray-300"
          />
        </div>

        <button
          className="w-full bg-blue-600 text-white  py-2 rounded hover:bg-blue-700 transition"
          //   onClick={() => router.push("/launch-boat-service")}
          onClick={() => router.push("/launch-boat-service-crew-supplier")}
        >
          NEXT
        </button>
      </div>
    </div>
  );
}
