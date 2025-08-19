import React, { useState } from "react";
import "../Styles/Faq.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const faqData = [
  {
    question: "What is Krushi?",
    answer:
      "Krushi is a Public Charitable Trust designed to carry out farming on extensive scale Natural & Sustainable methods.",
  },
  {
    question: "How does it work?",
    answer:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis saepe molestiae distinctio asperiores cupiditate consequuntur dolor ullam, iure eligendi harum eaque hic corporis debitis porro consectetur voluptate rem officiis architecto.",
  },
  {
    question: "What are the major challanges of current agriculture?",
    answer:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis saepe molestiae distinctio asperiores cupiditate consequuntur dolor ullam, iure eligendi harum eaque hic corporis debitis porro consectetur voluptate rem officiis architecto.",
  },
  {
    question: "How does the Krushi address the above challanges?",
    answer:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis saepe molestiae distinctio asperiores cupiditate consequuntur dolor ullam, iure eligendi harum eaque hic corporis debitis porro consectetur voluptate rem officiis architecto.",
  },
  {
    question: "How can I be a part of Krushi?",
    answer:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis saepe molestiae distinctio asperiores cupiditate consequuntur dolor ullam, iure eligendi harum eaque hic corporis debitis porro consectetur voluptate rem officiis architecto.",
  },
  {
    question: "How does it work?",
    answer:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis saepe molestiae distinctio asperiores cupiditate consequuntur dolor ullam, iure eligendi harum eaque hic corporis debitis porro consectetur voluptate rem officiis architecto.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="wrapper">
      <p>The Begninning of a New Asset class</p>
      <h1>Frequently Asked Questions</h1>

      {faqData.map((item, index) => (
        <div
          className={`faq ${openIndex === index ? "active" : ""}`}
          key={index}
        >
          <button
            className={`accordion ${openIndex === index ? "active" : ""}`}
            onClick={() => toggleAccordion(index)}
          >
            {item.question}
            <i
              className={`fa-solid fa-chevron-down ${
                openIndex === index ? "rotate" : ""
              }`}
            ></i>
          </button>
          <div
            className="pannel"
            style={{ display: openIndex === index ? "block" : "none" }}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Faq;
