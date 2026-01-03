import { useState } from "react";
import MobileLogin from "./components/MobileLogin";
import OtpVerify from "./components/OtpVerify";
import Home from "./components/Home";
import ProductDetail from "./components/ProductDetail";
import "./styles.css"
export default function App() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [selected, setSelected] = useState(null);

  if (step === 1)
    return (
      <MobileLogin
        onNext={(mobile) => {
          setPhone(mobile); // ✅ STORED HERE
          setStep(2);
        }}
      />
    );

  if (step === 2)
    return (
      <OtpVerify
        phone={phone} // ✅ PASSED HERE
        onNext={() => setStep(3)}
      />
    );

  if (step === 3)
    return (
      <Home
        onSelect={(p) => {
          setSelected(p);
          setStep(4);
        }}
      />
    );

  if (step === 4) return <ProductDetail product={selected} />;

  return null;
}
