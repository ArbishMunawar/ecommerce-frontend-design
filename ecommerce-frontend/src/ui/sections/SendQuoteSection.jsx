import { useState } from "react";
import quotebg from "../../assets/Image/backgrounds/quotebg.png";
const SendQuoteSection = () => {
  const [formData, setFormData] = useState({
    item: "",
    details: "",
    quantity: "",
    unit: "Pcs",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="w-full pt-12 px-4">
      <div
        className="max-w-[1180px] mx-auto rounded-xl overflow-hidden bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${quotebg})`,
        }}
      >
        <div className="grid md:grid-cols-2 gap-8 p-8 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              An easy way to send <br /> requests to all suppliers
            </h2>
            <p className="text-white/90 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">
              Send quote to suppliers
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-black ">
              <input
                type="text"
                name="item"
                placeholder="What item you need?"
                value={formData.item}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <textarea
                name="details"
                placeholder="Type more details"
                rows="3"
                value={formData.details}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex gap-3">
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className=" border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Pcs</option>
                  <option>Kg</option>
                  <option>Boxes</option>
                </select>
              </div>

              <button
                type="submit"
                className=" bg-azure-blue hover:bg-blue-700 text-white text-[16px] py-[10.5px] px-[16px] rounded-md transition"
              >
                Send inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SendQuoteSection;
