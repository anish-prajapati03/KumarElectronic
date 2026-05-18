// Services.jsx

import { useState } from "react";

import {
  BatteryCharging,
  Wrench,
  RotateCcw,
  ShieldCheck,
  PlugZap,
  Printer,
  Ticket,
} from "lucide-react";

export default function Services() {

  const [formData, setFormData] = useState({
    customerName: "",
    mobileNo: "",
    serviceType: "",
    batteryName: "",
    issue: "",
  });

  const [ticket, setTicket] = useState(null);

  const serviceList = [
    {
      name: "Battery Charging",
      purpose: "Charging battery",
      icon: <BatteryCharging size={28} />,
    },

    {
      name: "Battery Repair",
      purpose: "Repair/service",
      icon: <Wrench size={28} />,
    },

    {
      name: "Return Battery",
      purpose: "Returned product",
      icon: <RotateCcw size={28} />,
    },

    {
      name: "New Battery Install",
      purpose: "New installation",
      icon: <PlugZap size={28} />,
    },

    {
      name: "Inverter Repair",
      purpose: "Repair inverter",
      icon: <Wrench size={28} />,
    },

    {
      name: "Warranty Claim",
      purpose: "Warranty issue",
      icon: <ShieldCheck size={28} />,
    },
  ];

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateTicket = () => {

    if (
      !formData.customerName ||
      !formData.mobileNo ||
      !formData.serviceType
    ) {
      alert("Please fill required fields");
      return;
    }

    const ticketId =
      "KE-" + Math.floor(1000 + Math.random() * 9000);

    const newTicket = {
      ...formData,
      ticketId,
      createdAt: new Date().toLocaleString(),
    };

    // Save to Local Storage
    const oldTickets =
      JSON.parse(localStorage.getItem("tickets")) || [];

    oldTickets.push(newTicket);

    localStorage.setItem(
      "tickets",
      JSON.stringify(oldTickets)
    );

    setTicket(newTicket);

    alert("Ticket Generated Successfully!");

    setFormData({
      customerName: "",
      mobileNo: "",
      serviceType: "",
      batteryName: "",
      issue: "",
    });
  };

  // Print Only Ticket
  const handlePrint = () => {

    const printContents =
      document.getElementById("print-section").innerHTML;

    const originalContents =
      document.body.innerHTML;

    document.body.innerHTML = printContents;

    window.print();

    document.body.innerHTML = originalContents;

    window.location.reload();
  };

  return (

    <div className="min-h-screen bg-gray-100 py-6 md:py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-950">
            Battery Services
          </h1>

          <p className="mt-3 text-gray-600 text-sm md:text-lg">
            Kumar Electronics & Electricals
          </p>

        </div>

        {/* Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

          {serviceList.map((service, index) => (

            <div
              key={index}
              onClick={() =>
                setFormData({
                  ...formData,
                  serviceType: service.name,
                })
              }
              className={`cursor-pointer rounded-3xl p-6 transition duration-300 shadow-lg border-2 bg-white hover:shadow-2xl ${formData.serviceType === service.name
                ? "border-yellow-400"
                : "border-transparent"
                }`}
            >

              <div className="text-yellow-500 mb-4">
                {service.icon}
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-blue-950">
                {service.name}
              </h2>

              <p className="mt-2 text-gray-600 text-sm md:text-base">
                {service.purpose}
              </p>

            </div>
          ))}

        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-5 md:p-10">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-950 mb-8">
            Customer Service Form
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Customer Name */}
            <input
              type="text"
              name="customerName"
              placeholder="Customer Name"
              value={formData.customerName}
              onChange={handleChange}
              className="border rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            {/* Mobile */}
            <input
              type="tel"
              name="mobileNo"
              placeholder="Mobile Number"
              value={formData.mobileNo}
              onChange={handleChange}
              className="border rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            {/* Battery Name */}
            <input
              type="text"
              name="batteryName"
              placeholder="Battery / Inverter Name"
              value={formData.batteryName}
              onChange={handleChange}
              className="border rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            {/* Service Type */}
            <input
              type="text"
              value={formData.serviceType}
              readOnly
              placeholder="Select Service"
              className="border rounded-2xl px-5 py-4 bg-gray-100 outline-none"
            />

          </div>

          {/* Problem */}
          <textarea
            name="issue"
            rows="4"
            placeholder="Problem Description"
            value={formData.issue}
            onChange={handleChange}
            className="w-full mt-6 border rounded-2xl px-5 py-4 outline-none resize-none focus:border-yellow-400"
          />

          {/* Generate Button */}
          <button
            onClick={generateTicket}
            className="mt-8 w-full bg-yellow-400 hover:bg-yellow-300 text-black py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition"
          >

            <Ticket size={22} />

            Generate Ticket

          </button>
        </div>

        {/* Ticket Section */}
        {ticket && (

          <div
            id="print-section"
            className="bg-white rounded-3xl shadow-2xl mt-10 p-5 md:p-10"
          >

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 border-b pb-6">

              {/* Logo */}
              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-full border-4 border-yellow-400 flex items-center justify-center text-3xl font-bold italic text-blue-950">
                  ke
                </div>

                <div>

                  <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">
                    Kumar Electronics
                  </h2>

                  <p className="text-gray-600 text-sm md:text-base">
                    Power Backup & Solar Solutions
                  </p>

                </div>
              </div>

              {/* Ticket */}
              <div className="text-left md:text-right">

                <h3 className="text-2xl font-bold text-yellow-500">
                  {ticket.ticketId}
                </h3>

                <p className="text-gray-500 text-sm">
                  {ticket.createdAt}
                </p>

              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

              <div>
                <h4 className="font-bold text-blue-950">
                  Customer Name
                </h4>

                <p>{ticket.customerName}</p>
              </div>

              <div>
                <h4 className="font-bold text-blue-950">
                  Mobile Number
                </h4>

                <p>{ticket.mobileNo}</p>
              </div>

              <div>
                <h4 className="font-bold text-blue-950">
                  Service Type
                </h4>

                <p>{ticket.serviceType}</p>
              </div>

              <div>
                <h4 className="font-bold text-blue-950">
                  Battery Name
                </h4>

                <p>{ticket.batteryName}</p>
              </div>

            </div>

            {/* Problem */}
            <div className="mt-6">

              <h4 className="font-bold text-blue-950">
                Problem Description
              </h4>

              <p className="mt-2 text-gray-700">
                {ticket.issue}
              </p>

            </div>

            {/* Signature */}
            <div className="mt-10 flex flex-col md:flex-row justify-between gap-10">

              <div>

                <p className="font-semibold">
                  Customer Signature
                </p>

                <div className="w-48 border-b mt-12"></div>

              </div>

              <div>

                <p className="font-semibold">
                  Authorized Signature
                </p>

                <div className="w-48 border-b mt-12"></div>

              </div>

            </div>

            {/* Print */}
            <div className="mt-10 print:hidden">

              <button
                onClick={handlePrint}
                className="bg-blue-950 hover:bg-blue-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition"
              >

                <Printer size={22} />

                Print Ticket

              </button>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}