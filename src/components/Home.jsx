import React, { useEffect, useState } from "react";

const Home = () => {
  const [formData, setFormData] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });

  const [books, setBooks] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (
      !formData.BookName ||
      !formData.BookTitle ||
      !formData.Author ||
      !formData.SellingPrice ||
      !formData.PublishDate
    ) {
      alert("All field are required");
      return;
    }

    const updateBooks = [...books, formData];
    setBooks(updateBooks);

    localStorage.setItem("books", JSON.stringify(updateBooks))


    setFormData({
      BookName: "",
      BookTitle: "",
      Author: "",
      SellingPrice: "",
      PublishDate: "",
    });
  };

  useEffect(() => {
    const storeBooks = localStorage.getItem("books")
    if(storeBooks) {
      setBooks(JSON.parse(storeBooks))
    }
  }, [])
  

  return (
    <div className="w-full px-5 min-h[calc(100vh-60px)]">
      <div className="w-full grid grid-cols-5 gap-3 my-4">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Name</label>
          <input
            type="text"
            name="BookName"
            value={formData.BookName}
            onChange={handleChange}
            placeholder="Book Name"
            className="w-full border-2 border-gray-500 rounded-sm outline-gray-500 outline-1 h-8 px-2 text-gray-800 "
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Title</label>
          <input
            type="text"
            name="BookTitle"
            value={formData.BookTitle}
            onChange={handleChange}
            placeholder="Book Title"
            className="w-full border-2 border-gray-500 rounded-sm outline-gray-500 outline-1 h-8 px-2 text-gray-800 "
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Author</label>
          <input
            type="text"
            name="Author"
            value={formData.Author}
            onChange={handleChange}
            placeholder="Book Author"
            className="w-full border-2 border-gray-500 rounded-sm outline-gray-500 outline-1 h-8 px-2 text-gray-800 "
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Selling Price</label>
          <input
            type="text"
            name="SellingPrice"
            value={formData.SellingPrice}
            onChange={handleChange}
            placeholder="Selling Price"
            className="w-full border-2 border-gray-500 rounded-sm outline-gray-500 outline-1 h-8 px-2 text-gray-800 "
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Publish Date</label>
          <input
            type="date"
            name="PublishDate"
            value={formData.PublishDate}
            onChange={handleChange}
            placeholder="Book Name"
            className="w-full border-2 border-gray-500 rounded-sm outline-gray-500 outline-1 h-8 px-2 text-gray-800 "
          />
        </div>
      </div>
      <div className="w-full flex justify-end">
        <button onClick={handleSubmit} className="bg-gray-600 text-white w-22 h-9 rounded-md cursor-pointer">
          SUBMIT
        </button>
      </div>

      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {books.map((book, index)=> (
                <tr key={index} className="hover:bg-gray-200">
                    <td className="px-6 py-3 whitespace-nowrap">{book.BookName}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{book.BookTitle}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{book.Author}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{book.SellingPrice}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{book.PublishDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
