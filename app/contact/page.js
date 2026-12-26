"use client";
import ContactForm from "../../components/ContactForm";
import Footer from "../../components/Footer";
import { useContent } from "../../components/Lang";

export default function Contact() {
  const { contact, person } = useContent();
  return (
    <>
      <main className="page"><div className="contact">
        <h1>{contact.title}</h1>
        <p className="intro">{contact.intro} <a href={`mailto:${person.email}`}>{person.email}</a></p>
        <div className="form"><ContactForm /></div>
      </div></main>
      <Footer />
    </>
  );
}
