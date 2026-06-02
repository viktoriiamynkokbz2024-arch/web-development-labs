import { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-2xl font-bold mb-4">
          Зворотний зв'язок
        </h2>

        <form
          action="ВАШ_FORMSPREE_ENDPOINT"
          method="POST"
        >
          <input
            type="text"
            name="name"
            placeholder="Ім'я"
            className="border p-2 w-full mb-2"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border p-2 w-full mb-2"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            className="border p-2 w-full mb-2"
          />

          <textarea
            name="message"
            placeholder="Повідомлення"
            className="border p-2 w-full mb-2"
            rows="4"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Відправити
          </button>

          <button
            type="button"
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
            onClick={() => setIsOpen(false)}
          >
            Закрити
          </button>

        </form>
      </div>
    </div>
  );
}

export default ContactForm;