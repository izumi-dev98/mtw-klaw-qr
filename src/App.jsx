import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";
import * as htmlToImage from "html-to-image";
import qr from "./assets/download.png";

export default function App() {
  const ref = useRef(null);

  const link = "https://docs.google.com/forms/d/1olFx_ngnWfrw1gg1i6EDFl2QUs0jsjcJA_QxKe_1xXI/edit#settings";
  const logo = qr;
  const heading = "Service Request MTW KL";

  const downloadPNG = async () => {
    if (!ref.current) return;

    const dataUrl = await htmlToImage.toPng(ref.current, {
      backgroundColor: "#ffffff",
      width: 1080,
      height: 1080,
    });

    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qr-1080p.png";
    a.click();
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-300">
      
      {/* VISUAL SCALE WRAPPER */}
      <div className="scale-[0.7] sm:scale-100">
        
        {/* EXPORT CARD */}
        <div
          ref={ref}
          className="w-[1080px] h-[1080px] bg-white rounded-3xl 
                     shadow-2xl flex flex-col items-center justify-center"
        >
          {/* Heading */}
          <h2 className="mb-6 text-[50px] font-serif font-semibold tracking-tight text-slate-800">
            {heading}
          </h2>

          {/* QR */}
          <div className="relative">
            <QRCodeCanvas
              value={link}
              size={860}      // 🔥 modern, dominant QR
              level="H"
              includeMargin
            />

            {/* Center logo */}
            <img
              src={logo}
              alt="logo"
              className="absolute top-1/2 left-1/2
                         w-[180px] h-[180px]
                         -translate-x-1/2 -translate-y-1/2
                         bg-white p-4 rounded-2xl shadow-md"
            />
          </div>

        
        </div>
      </div>

      {/* Floating button */}
      <button
        onClick={downloadPNG}
        className="fixed bottom-8 right-8 px-6 py-3 
                   bg-black text-white rounded-full 
                   shadow-lg hover:bg-slate-800 transition"
      >
        Download 1080p
      </button>
    </div>
  );
}
