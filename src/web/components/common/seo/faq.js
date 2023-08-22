import { useEffect, useState } from "react";
import styled from "styled-components";
import { Resources } from "resources";

const FAQTitle = styled.h2`
  margin-bottom: 10px;
`

const FAQQuestion = styled.div`
  font-size: 16px;
  font-weight: 700;
  border-top: 1px solid var(--cement-lighter);
  padding: 10px 0;
  cursor: pointer;
  ::before {
    display: inline-block;
    font-size: 22px;
    width: 24px;
    font-weight: 400;
    ${(props) => (props.show ? 'content: "-";' : 'content: "+";')}
  }
`
const FAQAnswer = styled.div`
  padding-left: 24px;
  padding-bottom: 10px;
`

const FAQItem = ({ data }) => {
  const [show, setShow] = useState(false);
  const showHandle = () => {
    setShow(!show);
  }
  return (
    <>
      <FAQQuestion
        onClick={showHandle}
        show={show}
      >
        {data.question}
      </FAQQuestion>
      {show && <FAQAnswer dangerouslySetInnerHTML={{ __html: data.answer }} />}
    </>);
}

const SEOFAQ = (props) => {
  const faqs = props.data.faqs;
  if (!faqs || faqs.length === 0) return <></>;
  const mainEntity = [];
  faqs.forEach((f) => {
    mainEntity.push({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    })
  });

  return (
    <>
      <FAQTitle>Câu hỏi thường gặp</FAQTitle>
      {
        faqs.map((item) => (
          <div
            key={item.id}
          >
            <FAQItem data={item}></FAQItem>
          </div>
        ))
      }
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "http://schema.org",
            "@type": "FAQPage",
            "mainEntity": mainEntity
          })
        }}
      />
    </>
  );
};

export default SEOFAQ;
