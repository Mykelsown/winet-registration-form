import Button from "./button";

export default function Header() {
  return (
    <div className="header">
      <img src="winet_logo.png" alt="winet-logo" className="logo" />
      <h1 className="title">
        winet coding school
        <span>3-Day Online Web Design + AI Integration Tutor</span>
      </h1>
      <p className="header-text-1">Learn web design fundamentals and how to integrate AI tools into your workflow in just 3 days.</p>
      <p className="header-text-2">This online tutor is designed for learners with prior computer knowledge.</p>
      <h4 className="header-fee-text">Course Fee: ₦9,999 only</h4>
      <Button><a href="#form">Register Now</a></Button>
    </div>
  );
}
